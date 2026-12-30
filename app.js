/* ============================================================================
   HÁN NGỮ 1 (PHIÊN BẢN 3) — ENGINE HỌC TẬP TƯƠNG TÁC & APPLE PENCIL
   ============================================================================ */

const STORAGE_KEY = "hanngu1_v3_progress_v1";

const LEVELS = [
  { min: 0, name: "Tập Sự" },
  { min: 120, name: "Đồng Sinh" },
  { min: 320, name: "Tú Tài" },
  { min: 650, name: "Cử Nhân" },
  { min: 1100, name: "Tiến Sĩ" },
  { min: 1800, name: "Trạng Nguyên" }
];

// --- Persistent State ---
let state = loadState();
let currentLessonId = state.lastLesson || 1;
let currentTab = "roadmap";
let speechRate = 0.92;
let sfxEnabled = true;
let zhVoice = null;

// Flashcard state
let fcUseSrs = false;
let fcHidePinyin = false;
let fcCards = [];
let fcIndex = 0;

// Writing Studio state
let writingMode = "guided"; // 'guided' | 'freehand'
let palmReject = false;
let touchpadMode = false; // Giữ phím Space + lướt Touchpad để viết không cần ấn
let spacePenDown = false;
let spaceStrokeActive = false;
let isPointerInPad = false;
let lastPadClientX = 0;
let lastPadClientY = 0;
let isSyntheticPadEvent = false;
let wrWordIndex = 0;
let wrCharIndex = 0;
let guidedOutlineVisible = true;
let freehandGhostVisible = true;
let writerInstance = null;

// Freehand Canvas state
let canvas, ctx;
let isDrawing = false;
let inkColor = "#1F1A17";
let strokesHistory = [];
let currentStroke = [];

// Games state
let activeGame = "match";
let blitzTimer = null;

// Dialogue state
let dlHidePy = false;
let dlHideVi = false;
let dialoguePlaying = false;

function defaultState() {
  return {
    xp: 0,
    streak: 1,
    lastStudyDate: todayStr(),
    lastLesson: 1,
    srs: {}, // key: "lessonId:zh" -> { box: 0..4, due: timestamp }
    practicedChars: {}, // key: single char -> true
    customVocab: {}, // key: lessonId -> [{ id, zh, py, hv, vi, tip, ex: { zh, py, vi }, custom: true }]
    hiddenVocab: {}, // key: "lessonId:zh" -> true (deleted built-in words)
    randomExcluded: {}, // key: book vocab id ("bk_1") -> true (temporarily excluded from Random)
    randomHard: {}, // key: book vocab id ("bk_1") -> true (marked hard -> repeat sooner)
    blitzHighScore: 0,
    santaHighScore: 0,
    theme: "light",
    xmas: true
  };
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = Object.assign(defaultState(), JSON.parse(raw));
    // Update streak
    const today = todayStr();
    if (parsed.lastStudyDate !== today) {
      const prev = new Date(parsed.lastStudyDate);
      const now = new Date(today);
      const diffDays = Math.round((now - prev) / 86400000);
      parsed.streak = diffDays === 1 ? (parsed.streak || 0) + 1 : 1;
      parsed.lastStudyDate = today;
    }
    return parsed;
  } catch {
    return defaultState();
  }
}

function saveState() {
  state.lastLesson = currentLessonId;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  updateTopStats();
}

function addXp(amount, message) {
  state.xp += amount;
  saveState();
  if (message) showToast(`${message} (+${amount} XP)`);
}

function getLevelName(xp) {
  let name = LEVELS[0].name;
  for (const lv of LEVELS) {
    if (xp >= lv.min) name = lv.name;
  }
  return name;
}

// --- Web Audio API Sound Effects (No external MP3 needed) ---
let audioCtx = null;
function playSfx(type) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "good") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === "win") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "triangle";
        o.connect(g);
        g.connect(audioCtx.destination);
        o.frequency.setValueAtTime(freq, now + i * 0.08);
        g.gain.setValueAtTime(0.14, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.26);
      });
    } else if (type === "bad") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(150, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (type === "flip") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch {}
}

// --- Mandarin Chinese Speech Synthesis (Safari/iPadOS safe + Audio Fallback) ---
let ttsAudioEl = null;

function initVoices() {
  if (!("speechSynthesis" in window)) return;
  const pick = () => {
    const voices = speechSynthesis.getVoices();
    zhVoice =
      voices.find(v => /tingting/i.test(v.name) && /zh/i.test(v.lang)) ||
      voices.find(v => /zh[-_]CN/i.test(v.lang) && /enhanced|premium|siri/i.test(v.name)) ||
      voices.find(v => /zh[-_]CN/i.test(v.lang)) ||
      voices.find(v => /^zh/i.test(v.lang)) ||
      null;
  };
  pick();
  speechSynthesis.onvoiceschanged = pick;
}

function playFallbackTts(text, onEnd) {
  try {
    if (ttsAudioEl) {
      ttsAudioEl.pause();
      ttsAudioEl = null;
    }
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`;
    ttsAudioEl = new Audio(url);
    ttsAudioEl.playbackRate = speechRate < 0.8 ? 0.78 : 1.0;
    if (onEnd) ttsAudioEl.onended = onEnd;
    ttsAudioEl.onerror = () => {
      showToast("⚠️ Không phát được giọng tiếng Trung. Hãy kiểm tra mạng hoặc bật giọng Tingting trên Mac/iPad.");
      if (onEnd) onEnd();
    };
    const p = ttsAudioEl.play();
    if (p && p.catch) {
      p.catch(() => {
        showToast("⚠️ Hãy kiểm tra kết nối mạng hoặc tắt chế độ Im lặng trên iPad.");
      });
    }
  } catch {
    showToast("⚠️ Trình duyệt chưa phát được âm thanh tiếng Trung.");
  }
}

function speakZh(text, onEnd) {
  if (!text) return;

  const hasSpeech = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  if (!hasSpeech) {
    playFallbackTts(text, onEnd);
    return;
  }

  const voices = speechSynthesis.getVoices();
  if (voices.length > 0 && !zhVoice) {
    zhVoice =
      voices.find(v => /zh[-_]CN/i.test(v.lang)) ||
      voices.find(v => /^zh/i.test(v.lang)) ||
      null;
  }

  // Nếu máy chưa cài giọng tiếng Trung (zh-CN) -> chuyển sang phát Audio chuẩn trực tiếp
  if (voices.length > 0 && !zhVoice) {
    playFallbackTts(text, onEnd);
    return;
  }

  const runSpeak = () => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      if (zhVoice) u.voice = zhVoice;
      u.rate = speechRate;
      let finished = false;
      u.onend = () => {
        if (finished) return;
        finished = true;
        if (onEnd) onEnd();
      };
      u.onerror = () => {
        if (finished) return;
        finished = true;
        playFallbackTts(text, onEnd);
      };
      speechSynthesis.speak(u);
    } catch {
      playFallbackTts(text, onEnd);
    }
  };

  // Tránh bug Safari/iPadOS bị hủy tiếng khi gọi cancel() đồng bộ ngay trước speak()
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel();
    setTimeout(runSpeak, 60);
  } else {
    runSpeak();
  }
}

function toggleSpeechRate() {
  speechRate = speechRate > 0.8 ? 0.65 : 0.92;
  document.getElementById("btn-speed").textContent = speechRate > 0.8 ? "🐇" : "🐢";
  showToast(speechRate > 0.8 ? "Tốc độ đọc: Chuẩn (0.92x)" : "Tốc độ đọc: Chậm dễ nghe (0.65x)");
}

function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  document.getElementById("btn-sound").textContent = sfxEnabled ? "🔊" : "🔇";
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("btn-theme").textContent = state.theme === "dark" ? "☀️" : "🌙";
}

function initXmasDecor() {
  const snowEl = document.getElementById("xmas-snow");
  if (snowEl && snowEl.childElementCount === 0) {
    const glyphs = ["❄", "❅", "❆", "✦", "•"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 32; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.left = `${(i * 3.17 + (i % 5) * 1.9) % 100}%`;
      flake.style.fontSize = `${10 + (i % 5) * 4}px`;
      flake.style.opacity = String((0.42 + (i % 5) * 0.13).toFixed(2));
      flake.style.setProperty("--fall-dur", `${8 + (i % 7) * 1.8}s`);
      flake.style.setProperty("--fall-delay", `${-((i * 1.3) % 14)}s`);
      flake.style.setProperty("--sway-dur", `${3 + (i % 4) * 0.9}s`);
      const inner = document.createElement("span");
      inner.className = "snowflake-inner";
      inner.textContent = glyphs[i % glyphs.length];
      flake.appendChild(inner);
      frag.appendChild(flake);
    }
    snowEl.appendChild(frag);
  }

  const lightsEl = document.getElementById("xmas-lights");
  if (lightsEl && lightsEl.childElementCount === 0) {
    const colors = ["#FF4D4F", "#FBBF24", "#22C55E", "#38BDF8"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 26; i++) {
      const bulb = document.createElement("span");
      bulb.className = "xmas-bulb";
      bulb.style.setProperty("--bulb-color", colors[i % colors.length]);
      bulb.style.setProperty("--twinkle-dur", `${1.6 + (i % 4) * 0.45}s`);
      bulb.style.setProperty("--twinkle-delay", `${(i % 6) * 0.28}s`);
      frag.appendChild(bulb);
    }
    lightsEl.appendChild(frag);
  }
}

function applyXmasTheme() {
  const on = state.xmas !== false;
  document.documentElement.setAttribute("data-xmas", on ? "on" : "off");
  if (on) initXmasDecor();
  const btn = document.getElementById("btn-xmas");
  if (btn) btn.classList.toggle("on", on);
  const greeting = document.getElementById("hero-greeting");
  if (greeting) {
    greeting.textContent = on
      ? "🎄 Giáng Sinh An Lành — Chinh phục Hán Ngữ 1! 🎅❄️"
      : "Chinh phục Giáo trình Hán ngữ 1! 🏮";
  }
  const sub = document.getElementById("brand-sub");
  if (sub) {
    sub.textContent = on
      ? "❄️ Merry Christmas · Mac & iPad Pencil 🎁"
      : "Tập 1 Quyển Thượng · Mac & iPad Pencil";
  }
}

function toggleXmas() {
  state.xmas = state.xmas === false ? true : false;
  applyXmasTheme();
  saveState();
  showToast(state.xmas ? "🎄 Đã bật giao diện Giáng Sinh tuyết rơi!" : "Đã tắt hiệu ứng Giáng Sinh.");
}

// --- Toast ---
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

// --- Helpers ---
let BASE_VOCAB_BY_LESSON = null;

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function syncCustomVocabIntoData() {
  if (!window.HAN_NGU_DATA) return;
  if (!BASE_VOCAB_BY_LESSON) {
    BASE_VOCAB_BY_LESSON = {};
    for (const l of window.HAN_NGU_DATA) {
      BASE_VOCAB_BY_LESSON[l.id] = l.vocab.slice();
    }
  }
  if (!state.customVocab || typeof state.customVocab !== "object") {
    state.customVocab = {};
  }
  if (!state.hiddenVocab || typeof state.hiddenVocab !== "object") {
    state.hiddenVocab = {};
  }
  for (const l of window.HAN_NGU_DATA) {
    const base = (BASE_VOCAB_BY_LESSON[l.id] || []).filter(v => !state.hiddenVocab[wordKey(l.id, v.zh)]);
    const extras = Array.isArray(state.customVocab[l.id]) ? state.customVocab[l.id] : [];
    l.vocab = [...base, ...extras];
  }
}

function getLesson(id = currentLessonId) {
  return window.HAN_NGU_DATA.find(l => l.id === id) || window.HAN_NGU_DATA[0];
}

function wordKey(lessonId, zh) {
  return `${lessonId}:${zh}`;
}

function getAllVocabWithLesson() {
  const list = [];
  for (const l of window.HAN_NGU_DATA) {
    for (const v of l.vocab) {
      list.push({ ...v, lessonId: l.id });
    }
  }
  return list;
}

function getSrsDueCards() {
  const now = Date.now();
  const due = [];
  for (const l of window.HAN_NGU_DATA) {
    for (const v of l.vocab) {
      const rec = state.srs[wordKey(l.id, v.zh)];
      if (rec && rec.due <= now) {
        due.push({ ...v, lessonId: l.id });
      }
    }
  }
  return due;
}

function updateTopStats() {
  document.getElementById("stat-streak").textContent = state.streak;
  document.getElementById("stat-xp").textContent = state.xp;
  document.getElementById("stat-level").textContent = getLevelName(state.xp);
  const dueCount = getSrsDueCards().length;
  const dueEl = document.getElementById("srs-due-count");
  if (dueEl) dueEl.textContent = dueCount;
  const hsEl = document.getElementById("gm-highscore");
  if (hsEl) hsEl.textContent = state.blitzHighScore || 0;
}

// --- Navigation & Lesson Selectors ---
function populateLessonSelects() {
  const ids = ["fc-lesson-select", "wr-lesson-select", "gm-lesson-select", "dl-lesson-select", "vm-lesson"];
  const optionsHtml = window.HAN_NGU_DATA.map(
    l => `<option value="${l.id}">Bài ${l.id}: ${l.titleZh} — ${l.titleVi}</option>`
  ).join("");
  ids.forEach(id => {
    const sel = document.getElementById(id);
    if (sel) {
      sel.innerHTML = optionsHtml;
      sel.value = String(currentLessonId);
    }
  });
}

function selectLesson(id) {
  currentLessonId = id;
  ["fc-lesson-select", "wr-lesson-select", "gm-lesson-select", "dl-lesson-select"].forEach(selId => {
    const sel = document.getElementById(selId);
    if (sel) sel.value = String(id);
  });
  saveState();
  if (currentTab === "flashcard") {
    fcUseSrs = false;
    loadFlashcards();
  } else if (currentTab === "writing") {
    wrWordIndex = 0;
    wrCharIndex = 0;
    renderWritingStudio();
  } else if (currentTab === "games") {
    startActiveGame();
  } else if (currentTab === "dialogue") {
    renderDialogue();
  }
}

function switchTab(tab) {
  clearInterval(blitzTimer);
  stopSantaGame();
  dialoguePlaying = false;
  spacePenDown = false;
  document.getElementById("pad-frame")?.classList.remove("pen-down");
  endSpaceStroke();
  rndSpacePenDown = false;
  document.getElementById("rnd-pad-frame")?.classList.remove("pen-down");
  teardownRandomWriter();
  if ("speechSynthesis" in window) speechSynthesis.cancel();

  currentTab = tab;
  document.documentElement.setAttribute("data-tab", tab);
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  document.querySelectorAll(".view").forEach(v => {
    v.classList.toggle("active", v.id === `view-${tab}`);
  });

  if (tab === "roadmap") renderRoadmap();
  if (tab === "flashcard") loadFlashcards();
  if (tab === "random") initRandomReview();
  if (tab === "writing") renderWritingStudio();
  if (tab === "games") startActiveGame();
  if (tab === "dialogue") renderDialogue();
}

// ============================================================================
// TAB 1: ROADMAP (15 LESSONS)
// ============================================================================
function renderRoadmap() {
  const grid = document.getElementById("lessons-grid");
  grid.innerHTML = window.HAN_NGU_DATA.map(lesson => {
    const total = lesson.vocab.length;
    const mastered = lesson.vocab.filter(v => {
      const rec = state.srs[wordKey(lesson.id, v.zh)];
      return rec && rec.box >= 2;
    }).length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    return `
      <div class="lesson-card">
        <div class="lesson-card-top">
          <span class="lesson-num" style="background:${lesson.color}">${lesson.icon} Bài ${lesson.id}</span>
          <span style="font-size:12px;font-weight:800;color:${pct === 100 ? "var(--jade)" : "var(--text-muted)"}">${pct}%</span>
        </div>
        <div>
          <div class="lesson-zh">${lesson.titleZh}</div>
          <div class="lesson-py">${lesson.titlePy}</div>
          <div class="lesson-vi">${lesson.titleVi}</div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="lesson-meta">
          <span>📚 ${total} từ mới</span>
          <span>✅ Thuộc ${mastered}/${total}</span>
        </div>
        <div class="lesson-card-actions">
          <button class="btn btn-sm btn-soft" onclick="openLessonIn(${lesson.id}, 'flashcard')">⚡ Học từ</button>
          <button class="btn btn-sm" onclick="openLessonIn(${lesson.id}, 'writing')">✍️ Viết</button>
          <button class="btn btn-sm" onclick="openLessonIn(${lesson.id}, 'games')">🎮 Game</button>
        </div>
      </div>
    `;
  }).join("");
  updateTopStats();
}

function openLessonIn(lessonId, tab) {
  currentLessonId = lessonId;
  ["fc-lesson-select", "wr-lesson-select", "gm-lesson-select", "dl-lesson-select"].forEach(selId => {
    const sel = document.getElementById(selId);
    if (sel) sel.value = String(lessonId);
  });
  fcUseSrs = false;
  wrWordIndex = 0;
  wrCharIndex = 0;
  saveState();
  switchTab(tab);
}

function startSrsReview() {
  const due = getSrsDueCards();
  if (due.length === 0) {
    showToast("Tuyệt vời! Chưa có từ nào sắp quên, hãy học bài mới nhé 🚀");
    openLessonIn(currentLessonId, "flashcard");
    return;
  }
  fcUseSrs = true;
  switchTab("flashcard");
}

// ============================================================================
// TAB 2: FLASHCARD & VOCAB LIST
// ============================================================================
function loadFlashcards() {
  const lesson = getLesson();
  if (fcUseSrs) {
    fcCards = getSrsDueCards();
    if (fcCards.length === 0) {
      fcUseSrs = false;
      fcCards = lesson.vocab.map(v => ({ ...v, lessonId: lesson.id }));
    }
  } else {
    fcCards = lesson.vocab.map(v => ({ ...v, lessonId: lesson.id }));
  }
  fcIndex = 0;
  document.getElementById("btn-fc-mode").textContent = fcUseSrs ? "🧠 Đang ôn SRS" : "📚 Theo bài";
  renderFlashcard();
  renderVocabList();
}

function toggleFcSource() {
  const due = getSrsDueCards();
  if (!fcUseSrs && due.length === 0) {
    showToast("Chưa có từ đến hạn ôn SRS. Hãy học thẻ để kích hoạt lịch ôn!");
    return;
  }
  fcUseSrs = !fcUseSrs;
  loadFlashcards();
}

function toggleFcPinyin() {
  fcHidePinyin = !fcHidePinyin;
  document.getElementById("btn-toggle-py").textContent = fcHidePinyin ? "👁️ Hiện Pinyin" : "👁️ Ẩn Pinyin";
  renderFlashcard();
}

function shuffleFlashcards() {
  for (let i = fcCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fcCards[i], fcCards[j]] = [fcCards[j], fcCards[i]];
  }
  fcIndex = 0;
  renderFlashcard();
  showToast("Đã trộn ngẫu nhiên bộ thẻ!");
}

function renderFlashcard() {
  const card = fcCards[fcIndex];
  if (!card) return;
  const el = document.getElementById("flashcard-el");
  el.classList.remove("flipped");

  document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${fcCards.length}`;
  document.getElementById("fc-lesson-tag").textContent = `Bài ${card.lessonId}`;
  document.getElementById("fc-zh").textContent = card.zh;
  document.getElementById("fc-py").textContent = fcHidePinyin ? "••••••" : card.py;

  document.getElementById("fc-hv").textContent = card.hv ? `Hán-Việt: ${card.hv}` : (card.custom ? "Từ tự thêm" : "");
  document.getElementById("fc-vi").textContent = card.vi;
  document.getElementById("fc-back-zhpy").textContent = `${card.zh} · ${card.py}`;
  document.getElementById("fc-tip").innerHTML = `<strong>💡 Mẹo nhớ nhanh:</strong> ${escapeHtml(card.tip || "Luyện nghe và viết lại nhiều lần để ghi nhớ!")}`;
  const ex = card.ex || { zh: card.zh, py: card.py, vi: card.vi };
  document.getElementById("fc-ex-zh").textContent = ex.zh || card.zh;
  document.getElementById("fc-ex-py").textContent = ex.py || card.py;
  document.getElementById("fc-ex-vi").textContent = ex.vi || card.vi;
}

function flipCard() {
  document.getElementById("flashcard-el").classList.toggle("flipped");
  playSfx("flip");
}

function speakCurrentCard() {
  const card = fcCards[fcIndex];
  if (card) speakZh(card.zh);
}

function speakCurrentExample() {
  const card = fcCards[fcIndex];
  if (card) speakZh(card.ex.zh);
}

function jumpToWriteCurrent() {
  const card = fcCards[fcIndex];
  if (!card) return;
  currentLessonId = card.lessonId;
  const lesson = getLesson(currentLessonId);
  wrWordIndex = Math.max(0, lesson.vocab.findIndex(v => v.zh === card.zh));
  wrCharIndex = 0;
  populateLessonSelects();
  switchTab("writing");
}

function rateCard(level) {
  const card = fcCards[fcIndex];
  if (!card) return;
  const key = wordKey(card.lessonId, card.zh);
  const now = Date.now();
  const day = 86400000;

  if (level === "hard") {
    state.srs[key] = { box: 0, due: now };
    playSfx("bad");
    // Re-insert card 2 slots ahead so user reviews immediately
    fcCards.splice(Math.min(fcIndex + 3, fcCards.length), 0, card);
    showToast("Đã đưa vào vòng lặp ôn ngay!");
  } else if (level === "good") {
    state.srs[key] = { box: 1, due: now + day };
    playSfx("good");
    addXp(8, "Tốt lắm! Hẹn ôn lại ngày mai");
  } else {
    state.srs[key] = { box: 3, due: now + day * 4 };
    playSfx("win");
    addXp(15, "Thuộc lòng! 🚀");
  }

  saveState();
  fcIndex = (fcIndex + 1) % fcCards.length;
  renderFlashcard();
  renderVocabList();
}

function renderVocabList() {
  const lesson = getLesson();
  const listEl = document.getElementById("vocab-list");

  const baseAll = (BASE_VOCAB_BY_LESSON && BASE_VOCAB_BY_LESSON[lesson.id]) || [];
  const hiddenCount = baseAll.filter(v => state.hiddenVocab && state.hiddenVocab[wordKey(lesson.id, v.zh)]).length;
  const restoreBtn = document.getElementById("btn-restore-vocab");
  if (restoreBtn) {
    restoreBtn.classList.toggle("hidden", hiddenCount === 0);
    if (hiddenCount > 0) {
      restoreBtn.textContent = `↩️ Khôi phục ${hiddenCount} từ đã xóa`;
    }
  }

  if (lesson.vocab.length === 0) {
    listEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--text-muted);font-weight:600;">Chưa có từ nào trong bài này. Bấm "➕ Thêm từ mới" hoặc "↩️ Khôi phục" nhé!</div>`;
    return;
  }

  listEl.innerHTML = lesson.vocab.map((v, idx) => {
    const rec = state.srs[wordKey(lesson.id, v.zh)];
    const mastered = rec && rec.box >= 2;
    const hvHtml = v.hv ? `<span style="font-size:11px;color:var(--gold);">(${escapeHtml(v.hv)})</span>` : "";
    const badgeHtml = v.custom ? `<span class="custom-badge">Tự thêm</span>` : "";
    const editBtn = v.custom
      ? `<button class="icon-btn" onclick="openVocabModal(${lesson.id}, '${escapeHtml(v.id)}')" title="Sửa từ">✏️</button>`
      : "";
    const delBtn = v.custom
      ? `<button class="icon-btn" onclick="deleteCustomVocab(${lesson.id}, '${escapeHtml(v.id)}')" title="Xóa từ">🗑️</button>`
      : `<button class="icon-btn" onclick="deleteBuiltInVocab(${lesson.id}, ${idx})" title="Xóa từ khỏi bài">🗑️</button>`;
    return `
      <div class="vocab-item ${mastered ? "mastered" : ""}">
        <div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <span class="vocab-zh">${escapeHtml(v.zh)}</span>
            <span style="color:var(--primary);font-weight:700;font-size:14px;">${escapeHtml(v.py)}</span>
            ${badgeHtml}
          </div>
          <div style="font-size:14px;font-weight:600;">${escapeHtml(v.vi)} ${hvHtml}</div>
        </div>
        <div class="vocab-actions">
          <button class="icon-btn" onclick="speakVocabAt(${idx})" title="Nghe">🔊</button>
          <button class="icon-btn" onclick="openWordInWriter(${idx})" title="Tập viết">✍️</button>
          ${editBtn}
          ${delBtn}
        </div>
      </div>
    `;
  }).join("");
}

function deleteBuiltInVocab(lessonId, idx) {
  const lesson = getLesson(lessonId);
  const item = lesson.vocab[idx];
  if (!item) return;
  if (!confirm(`Xóa từ「${item.zh} (${item.vi})」khỏi Bài ${lessonId}? (Bạn có thể khôi phục lại bất cứ lúc nào)`)) return;

  if (!state.hiddenVocab || typeof state.hiddenVocab !== "object") {
    state.hiddenVocab = {};
  }
  state.hiddenVocab[wordKey(lessonId, item.zh)] = true;
  syncCustomVocabIntoData();
  saveState();
  refreshActiveView();
  showToast(`🗑️ Đã xóa từ「${item.zh}」khỏi Bài ${lessonId}.`);
}

function restoreHiddenVocab(lessonId = currentLessonId) {
  const baseAll = (BASE_VOCAB_BY_LESSON && BASE_VOCAB_BY_LESSON[lessonId]) || [];
  let restored = 0;
  for (const v of baseAll) {
    const k = wordKey(lessonId, v.zh);
    if (state.hiddenVocab && state.hiddenVocab[k]) {
      delete state.hiddenVocab[k];
      restored++;
    }
  }
  if (restored === 0) return;
  syncCustomVocabIntoData();
  saveState();
  refreshActiveView();
  showToast(`↩️ Đã khôi phục ${restored} từ mặc định của Bài ${lessonId}!`);
}

function speakVocabAt(idx) {
  const v = getLesson().vocab[idx];
  if (v) speakZh(v.zh);
}

function openWordInWriter(idx) {
  wrWordIndex = idx;
  wrCharIndex = 0;
  switchTab("writing");
}

// ============================================================================
// TAB 2.5: RANDOM EXAM REVIEW (307 WORDS FROM BOOK VOCABULARY TABLE)
// ============================================================================
let rndHide = { zh: true, py: false, vi: false }; // mặc định ẩn Chữ Hán -> hiện khung ô Mễ luyện viết + Pinyin & Nghĩa ở dưới!
let rndRevealed = false;
let rndHintShown = false;
let rndAutoSpeak = false;
let rndCombo = 0;
let rndFlashTimer = null;
let rndQueue = [];
let rndCurrent = null;
let rndFilterInitialized = false;

function getBookVocabSource() {
  const list = Array.isArray(window.BOOK_VOCAB_LIST) ? window.BOOK_VOCAB_LIST : [];
  const filterVal = document.getElementById("rnd-lesson-filter")?.value || "all";
  if (filterVal === "hard") {
    return list.filter(w => state.randomHard && state.randomHard[w.id]);
  }
  if (filterVal === "all") return list;
  const lid = Number(filterVal);
  return list.filter(w => w.lesson === lid);
}

function getRandomActivePool() {
  if (!state.randomExcluded || typeof state.randomExcluded !== "object") {
    state.randomExcluded = {};
  }
  if (!state.randomHard || typeof state.randomHard !== "object") {
    state.randomHard = {};
  }
  return getBookVocabSource().filter(w => !state.randomExcluded[w.id]);
}

function populateRandomFilterOptions() {
  const sel = document.getElementById("rnd-lesson-filter");
  if (!sel) return;
  const prevVal = sel.value || "all";
  const all = window.BOOK_VOCAB_LIST || [];
  const hardCount = all.filter(w => state.randomHard && state.randomHard[w.id] && !(state.randomExcluded && state.randomExcluded[w.id])).length;
  const lessonOpts = (window.HAN_NGU_DATA || []).map(l => {
    const cnt = all.filter(w => w.lesson === l.id).length;
    return `<option value="${l.id}">Bài ${l.id}: ${l.titleZh} (${cnt} từ)</option>`;
  }).join("");
  sel.innerHTML =
    `<option value="all">📚 Tất cả 15 bài (${all.length} từ cuối sách)</option>` +
    `<option value="hard">🔥 Chỉ ôn từ Hay quên (${hardCount} từ)</option>` +
    lessonOpts;
  sel.value = prevVal;
}

function initRandomReview() {
  populateRandomFilterOptions();
  rndFilterInitialized = true;
  document.getElementById("rnd-autospeak-toggle")?.classList.toggle("on", rndAutoSpeak);

  updateRandomHideButtons();
  const pool = getRandomActivePool();
  if (!rndCurrent || !pool.some(w => w.id === rndCurrent.id)) {
    refillRandomQueue();
    pickNextFromQueue();
  } else {
    renderRandomCard();
    if (rndPadEnabled) refreshRandomPadForCurrentWord();
  }
  renderRandomExcludedList();
}

function onRandomFilterChange() {
  rndCurrent = null;
  refillRandomQueue();
  pickNextFromQueue();
  renderRandomExcludedList();
}

function refillRandomQueue() {
  const pool = getRandomActivePool();
  rndQueue = shuffleArr(pool);
  // Tránh lặp lại đúng từ vừa xem ở đầu vòng mới
  if (rndCurrent && rndQueue.length > 1 && rndQueue[0].id === rndCurrent.id) {
    const swapIdx = 1 + Math.floor(Math.random() * (rndQueue.length - 1));
    [rndQueue[0], rndQueue[swapIdx]] = [rndQueue[swapIdx], rndQueue[0]];
  }
}

function pickNextFromQueue() {
  const pool = getRandomActivePool();
  if (pool.length === 0) {
    rndCurrent = null;
    rndQueue = [];
    rndRevealed = false;
    renderRandomCard();
    return;
  }
  // Lọc các từ đã bị bỏ tạm khỏi hàng đợi hiện tại
  rndQueue = rndQueue.filter(w => !state.randomExcluded[w.id]);
  if (rndQueue.length === 0) {
    refillRandomQueue();
  }
  rndCurrent = rndQueue.shift() || pool[0];
  rndRevealed = false;
  rndHintShown = false;
  rndGhostVisible = false;
  rndSubCharIdx = 0;
  teardownRandomWriter();
  renderRandomCard();
  if (rndPadEnabled) {
    refreshRandomPadForCurrentWord();
  }
  if (rndAutoSpeak && rndCurrent) {
    speakRandomWord();
  }
}

function nextRandomWord() {
  pickNextFromQueue();
  playSfx("flip");
}

function updateRandomHideButtons() {
  document.getElementById("rnd-hide-zh")?.classList.toggle("on", rndHide.zh);
  document.getElementById("rnd-hide-py")?.classList.toggle("on", rndHide.py);
  document.getElementById("rnd-hide-vi")?.classList.toggle("on", rndHide.vi);
}

function toggleRandomHide(field) {
  const next = { ...rndHide, [field]: !rndHide[field] };
  if (next.zh && next.py && next.vi) {
    showToast("Giữ lại ít nhất 1 phần để đoán nhé (tối đa ẩn 2/3)!");
    return;
  }
  rndHide = next;
  if (field === "zh") rndGuidedOutline = !rndHide.zh;
  rndRevealed = false;
  updateRandomHideButtons();
  renderRandomCard();
  if (rndPadEnabled) refreshRandomPadForCurrentWord();
}

function setRandomHidePreset(hideZh, hidePy, hideVi) {
  rndHide = { zh: hideZh, py: hidePy, vi: hideVi };
  rndGuidedOutline = !hideZh;
  rndRevealed = false;
  updateRandomHideButtons();
  renderRandomCard();
  if (rndPadEnabled) refreshRandomPadForCurrentWord();
}

function toggleRandomReveal() {
  if (!rndCurrent) return;
  if (!rndHide.zh && !rndHide.py && !rndHide.vi) return;
  rndRevealed = !rndRevealed;
  playSfx("flip");
  renderRandomCard();
  if (rndPadEnabled && rndPadMode === "guided") {
    renderRandomSubCharButtons();
  }
}

function speakRandomWord() {
  if (!rndCurrent) return;
  // Bỏ dấu ngoặc/ba chấm để phát âm tự nhiên hơn (VD: 没(有) -> 没有, 太……了 -> 太了)
  const cleanZh = rndCurrent.zh.replace(/[()（）0…\.]/g, "");
  speakZh(cleanZh || rndCurrent.zh);
}

function toggleRandomAutoSpeak() {
  rndAutoSpeak = !rndAutoSpeak;
  document.getElementById("rnd-autospeak-toggle")?.classList.toggle("on", rndAutoSpeak);
  showToast(rndAutoSpeak ? "🔊 Đã bật Tự đọc phát âm khi chuyển từ!" : "Đã tắt Tự đọc phát âm.");
  if (rndAutoSpeak && rndCurrent) speakRandomWord();
}

function lookupBookWordMeta(word) {
  if (!word) return null;
  const cleanTarget = word.zh.replace(/[()（）0…\.]/g, "");
  for (const l of window.HAN_NGU_DATA || []) {
    for (const v of l.vocab || []) {
      if (v.zh === word.zh || v.zh === cleanTarget) {
        return { hv: v.hv || "", tip: v.tip || "", ex: v.ex || null };
      }
    }
  }
  return null;
}

function maskTargetInHintText(text, zh) {
  if (!text || !zh) return text;
  const chars = [...zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  if (chars.length === 0) return text;
  let masked = text.split(zh).join("___");
  if (chars.length > 1) {
    masked = masked.split(chars.join("")).join("___");
  }
  return masked;
}

function renderRandomHintBox() {
  const box = document.getElementById("rnd-hint-box");
  const btn = document.getElementById("rnd-hint-btn");
  if (!box) return;
  if (!rndCurrent || !rndHintShown) {
    box.classList.add("hidden");
    if (btn) btn.classList.remove("btn-soft");
    return;
  }
  if (btn) btn.classList.add("btn-soft");

  const meta = lookupBookWordMeta(rndCurrent);
  const chars = getRandomHanziChars();
  const blindZh = rndHide.zh && !rndRevealed;

  let html = "";
  if (meta && meta.hv) {
    html += `<span class="hint-hv">Hán-Việt: ${escapeHtml(meta.hv)}</span><br/>`;
  }
  html += `<div><strong>💡 Mẹo nhớ:</strong> `;
  if (meta && meta.tip) {
    const tipText = blindZh ? maskTargetInHintText(meta.tip, rndCurrent.zh) : meta.tip;
    html += escapeHtml(tipText);
  } else {
    // Gợi ý cấu tạo & từ liên quan cho các từ chỉ có ở bảng cuối sách
    const related = (window.BOOK_VOCAB_LIST || [])
      .filter(w => w.id !== rndCurrent.id && chars.some(c => w.zh.includes(c)))
      .slice(0, 3);
    const relStr = related.length > 0 && !blindZh
      ? ` · Từ cùng gốc: ${related.map(r => `${r.zh} (${r.vi})`).join(", ")}`
      : related.length > 0
      ? ` · Có chung chữ với: ${related.map(r => r.vi).join(", ")}`
      : "";
    html += escapeHtml(`Từ gồm ${chars.length || 1} chữ Hán, nằm ở Bài ${rndCurrent.lesson}${relStr}.`);
  }
  html += `</div>`;

  if (meta && meta.ex && meta.ex.zh) {
    const exZh = blindZh ? maskTargetInHintText(meta.ex.zh, rndCurrent.zh) : meta.ex.zh;
    const exPy = rndHide.py && !rndRevealed ? "" : ` · ${meta.ex.py || ""}`;
    const exVi = rndHide.vi && !rndRevealed ? "" : ` — ${meta.ex.vi || ""}`;
    html += `<div class="hint-ex">💬 <strong>Ví dụ:</strong> ${escapeHtml(exZh)}${escapeHtml(exPy)}${escapeHtml(exVi)}</div>`;
  }

  box.innerHTML = html;
  box.classList.remove("hidden");
}

function showRandomHint() {
  if (!rndCurrent) return;
  rndHintShown = !rndHintShown;
  playSfx("flip");
  renderRandomHintBox();
}

function flashRandomOutline() {
  if (!rndCurrent || !rndPadEnabled) {
    showToast("Hãy bật Khung viết để dùng Nhá nét 1s nhé!");
    return;
  }
  clearTimeout(rndFlashTimer);
  playSfx("flip");
  if (rndPadMode === "guided" && rndWriter) {
    rndWriter.showOutline({ duration: 0 });
    rndFlashTimer = setTimeout(() => {
      if (rndWriter && !rndGuidedOutline) {
        rndWriter.hideOutline({ duration: 0 });
      }
    }, 1200);
  } else if (rndPadMode === "free") {
    const ghost = document.getElementById("rnd-pad-ghost");
    if (ghost) {
      ghost.classList.remove("hidden");
      rndFlashTimer = setTimeout(() => {
        if (!rndGhostVisible) ghost.classList.add("hidden");
      }, 1200);
    }
  }
}

function markRandomHard() {
  if (!rndCurrent) return;
  if (!state.randomHard || typeof state.randomHard !== "object") {
    state.randomHard = {};
  }
  const hardWord = rndCurrent;
  state.randomHard[hardWord.id] = true;
  rndCombo = 0;
  saveState();
  populateRandomFilterOptions();
  playSfx("bad");
  // Chèn lại từ hay quên vào vị trí 2-3 lượt tới trong hàng đợi để ôn lặp ngay!
  rndQueue = rndQueue.filter(w => w.id !== hardWord.id);
  const insertAt = Math.min(2, rndQueue.length);
  rndQueue.splice(insertAt, 0, hardWord);
  showToast(`🔁 Đã đánh dấu Hay quên「${hardWord.zh}」— sẽ hiện lại sau 2 lượt nữa!`);
  pickNextFromQueue();
}

function renderRandomCard() {
  const totalInScope = getBookVocabSource().length;
  const activePool = getRandomActivePool();
  const statEl = document.getElementById("rnd-pool-stat");
  if (statEl) {
    statEl.textContent = `Còn lại: ${activePool.length} / ${totalInScope} từ`;
  }

  const zhEl = document.getElementById("rnd-zh");
  const pyEl = document.getElementById("rnd-py");
  const viEl = document.getElementById("rnd-vi");
  const lessonTag = document.getElementById("rnd-lesson-tag");
  const posTag = document.getElementById("rnd-pos-tag");
  const hardBadge = document.getElementById("rnd-hard-badge");
  const comboBadge = document.getElementById("rnd-combo-badge");
  const revealBtn = document.getElementById("rnd-reveal-btn");
  const exBtn = document.getElementById("rnd-exclude-btn");
  const hardBtn = document.getElementById("rnd-hard-btn");
  const nextBtn = document.getElementById("rnd-next-btn");

  if (comboBadge) {
    comboBadge.classList.toggle("hidden", rndCombo < 2);
    comboBadge.textContent = `🔥 Chuỗi ${rndCombo}`;
  }

  if (!rndCurrent) {
    if (lessonTag) lessonTag.textContent = "Hoàn thành";
    if (posTag) posTag.textContent = "🎉";
    if (hardBadge) hardBadge.classList.add("hidden");
    if (zhEl) { zhEl.className = "rnd-field rnd-zh"; zhEl.textContent = "🎉"; }
    if (pyEl) { pyEl.className = "rnd-field rnd-py"; pyEl.textContent = "Bạn đã nhớ hết toàn bộ từ trong danh sách này!"; }
    if (viEl) { viEl.className = "rnd-field rnd-vi"; viEl.textContent = "Bấm '🔄 Cho tất cả vào lại' bên dưới để ôn vòng mới nhé."; }
    if (exBtn) exBtn.disabled = true;
    if (hardBtn) hardBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (revealBtn) revealBtn.classList.add("hidden");
    renderRandomHintBox();
    return;
  }

  if (exBtn) exBtn.disabled = false;
  if (hardBtn) hardBtn.disabled = false;
  if (nextBtn) nextBtn.disabled = false;

  if (lessonTag) lessonTag.textContent = `Bài ${rndCurrent.lesson}`;
  if (posTag) {
    posTag.textContent = rndCurrent.pos ? `(${rndCurrent.pos})` : "Cụm từ";
  }
  if (hardBadge) {
    hardBadge.classList.toggle("hidden", !(state.randomHard && state.randomHard[rndCurrent.id]));
  }

  const anyHidden = rndHide.zh || rndHide.py || rndHide.vi;
  if (revealBtn) {
    revealBtn.classList.toggle("hidden", !anyHidden);
    revealBtn.textContent = rndRevealed ? "🙈 Ẩn lại (Space)" : "👁️ Hiện đáp án (Space)";
  }

  const maskZh = rndHide.zh && !rndRevealed;
  const maskPy = rndHide.py && !rndRevealed;
  const maskVi = rndHide.vi && !rndRevealed;
  const padCard = document.getElementById("rnd-pad-card");

  if (padCard) {
    padCard.classList.toggle("hidden", !rndPadEnabled);
  }

  if (zhEl) {
    // Khi đang bật Khung viết VÀ đang ẩn Chữ Hán (chưa bấm Hiện đáp án) -> thay chỗ Chữ Hán bằng ô Mễ luôn, không hiện chữ Hán!
    if (rndPadEnabled && maskZh) {
      zhEl.className = "rnd-field rnd-zh hidden";
      zhEl.textContent = "";
    } else {
      zhEl.className = `rnd-field rnd-zh${maskZh ? " masked" : ""}`;
      zhEl.textContent = maskZh ? "🙈 Chữ Hán đang ẩn" : rndCurrent.zh;
    }
  }
  if (pyEl) {
    pyEl.className = `rnd-field rnd-py${maskPy ? " masked" : ""}`;
    pyEl.textContent = maskPy ? "🙈 Pinyin đang ẩn" : rndCurrent.py;
  }
  if (viEl) {
    viEl.className = `rnd-field rnd-vi${maskVi ? " masked" : ""}`;
    viEl.textContent = maskVi ? "🙈 Nghĩa Tiếng Việt đang ẩn" : rndCurrent.vi;
  }
  renderRandomHintBox();
}

function excludeCurrentRandomWord() {
  if (!rndCurrent) return;
  if (!state.randomExcluded || typeof state.randomExcluded !== "object") {
    state.randomExcluded = {};
  }
  const excludedZh = rndCurrent.zh;
  state.randomExcluded[rndCurrent.id] = true;
  if (state.randomHard && state.randomHard[rndCurrent.id]) {
    delete state.randomHard[rndCurrent.id];
  }
  rndCombo++;
  playSfx("good");
  addXp(3, `Đã nhớ「${excludedZh}」(Chuỗi ${rndCombo} 🔥)`);
  populateRandomFilterOptions();
  pickNextFromQueue();
  renderRandomExcludedList();
}

function restoreRandomWord(id) {
  if (!state.randomExcluded || !state.randomExcluded[id]) return;
  const item = (window.BOOK_VOCAB_LIST || []).find(w => w.id === id);
  delete state.randomExcluded[id];
  saveState();
  if (item) {
    // Cho ngay vào hàng đợi random và nếu đang hết từ thì hiện luôn
    rndQueue.push(item);
    if (!rndCurrent) pickNextFromQueue();
    else renderRandomCard();
    showToast(`↩️ Đã cho「${item.zh}」vào lại vòng Random!`);
  }
  renderRandomExcludedList();
}

function restoreAllRandomWords() {
  const scope = getBookVocabSource();
  let count = 0;
  for (const w of scope) {
    if (state.randomExcluded && state.randomExcluded[w.id]) {
      delete state.randomExcluded[w.id];
      count++;
    }
  }
  if (count === 0) {
    showToast("Chưa có từ nào bị bỏ tạm trong danh sách này.");
    return;
  }
  saveState();
  refillRandomQueue();
  if (!rndCurrent) pickNextFromQueue();
  else renderRandomCard();
  renderRandomExcludedList();
  showToast(`🔄 Đã cho lại toàn bộ ${count} từ vào vòng Random!`);
}

function renderRandomExcludedList() {
  const scope = getBookVocabSource();
  const excluded = scope.filter(w => state.randomExcluded && state.randomExcluded[w.id]);
  const countEl = document.getElementById("rnd-excluded-count");
  const listEl = document.getElementById("rnd-excluded-list");
  const restoreAllBtn = document.getElementById("rnd-restore-all-btn");
  if (countEl) countEl.textContent = excluded.length;
  if (restoreAllBtn) restoreAllBtn.disabled = excluded.length === 0;
  if (!listEl) return;

  if (excluded.length === 0) {
    listEl.innerHTML = `<div style="font-size:13px;color:var(--text-muted);padding:6px 0;">Chưa có từ nào được bỏ tạm. Khi gặp từ đã thuộc, bấm <strong>✅ Đã nhớ — Bỏ tạm khỏi Random</strong> nhé!</div>`;
    return;
  }

  const q = normalizeSearchText(document.getElementById("rnd-ex-search")?.value || "");
  const filtered = q
    ? excluded.filter(w =>
        w.zh.includes(q) ||
        normalizeSearchText(w.py).includes(q) ||
        normalizeSearchText(w.vi).includes(q)
      )
    : excluded;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="font-size:13px;color:var(--text-muted);padding:6px 0;">Không tìm thấy từ nào khớp với từ khóa.</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(w => `
      <div class="rnd-ex-chip">
        <span class="rnd-ex-zh">${escapeHtml(w.zh)}</span>
        <span class="rnd-ex-py">${escapeHtml(w.py)}</span>
        <span class="rnd-ex-vi">— ${escapeHtml(w.vi)} (B.${w.lesson})</span>
        <button class="rnd-ex-restore" onclick="restoreRandomWord('${w.id}')">↩️ Cho lại</button>
      </div>
    `)
    .join("");
}

// --- Random Tab Integrated Writing Pad (Guided Hanzi Writer + Freehand + Space Glide) ---
let rndPadEnabled = true;
let rndPadMode = "guided"; // mặc định 'guided' (chuẩn thứ tự nét giống hệt tab Tập Viết!) | 'free'
let rndGhostVisible = false;
let rndGuidedOutline = false;
let rndSubCharIdx = 0;
let rndWriter = null;
let rndAdvanceTimer = null;
let rndWriterSession = 0;
let rndCanvas = null;
let rndCtx = null;
let rndIsDrawing = false;
let rndStrokes = [];
let rndCurStroke = [];
let rndPadEventsBound = false;
let rndPointerInPad = false;
let rndSpacePenDown = false;
let rndSpaceStrokeActive = false;
let rndLastClientX = 0;
let rndLastClientY = 0;
let rndSyntheticEvt = false;

function getRandomHanziChars() {
  if (!rndCurrent) return [];
  return [...rndCurrent.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
}

function toggleRandomPad() {
  rndPadEnabled = !rndPadEnabled;
  const card = document.getElementById("rnd-pad-card");
  const btn = document.getElementById("rnd-pad-toggle");
  const st = document.getElementById("rnd-pad-state");
  if (card) card.classList.toggle("hidden", !rndPadEnabled);
  if (btn) btn.classList.toggle("on", rndPadEnabled);
  if (st) st.textContent = rndPadEnabled ? "BẬT" : "TẮT";
  renderRandomCard();
  if (rndPadEnabled) {
    refreshRandomPadForCurrentWord();
  } else {
    rndSpacePenDown = false;
    endRndSpaceStroke();
  }
}

function setRandomPadMode(mode) {
  rndPadMode = mode;
  endRndSpaceStroke();
  refreshRandomPadForCurrentWord();
}

function bindRandomPadEvents() {
  if (rndPadEventsBound) return;
  const c = document.getElementById("rnd-freehand-canvas");
  const target = document.getElementById("rnd-hanzi-target");
  const frame = document.getElementById("rnd-pad-frame");
  if (!c || !target || !frame) return;
  rndPadEventsBound = true;

  const onMove = e => {
    if (rndSyntheticEvt) return;
    rndPointerInPad = true;
    rndLastClientX = e.clientX;
    rndLastClientY = e.clientY;
    if (touchpadMode && currentTab === "random" && rndPadEnabled && rndSpacePenDown && e.pointerType !== "touch") {
      if (!rndSpaceStrokeActive) startRndSpaceStroke(e.clientX, e.clientY);
      else moveRndSpaceStroke(e.clientX, e.clientY);
    }
  };
  frame.addEventListener("pointerenter", onMove);
  frame.addEventListener("pointermove", onMove);
  frame.addEventListener("pointerleave", () => {
    rndPointerInPad = false;
    if (rndSpaceStrokeActive) endRndSpaceStroke();
  });

  // Palm rejection guard for guided target
  ["pointerdown", "pointermove"].forEach(evName => {
    target.addEventListener(
      evName,
      e => {
        if (palmReject && e.pointerType === "touch") {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  });

  c.addEventListener("pointerdown", e => {
    if (palmReject && e.pointerType !== "pen") return;
    e.preventDefault();
    c.setPointerCapture(e.pointerId);
    rndIsDrawing = true;
    const pt = getRndCanvasPoint(e, c);
    rndCurStroke = [pt];
    drawRndSegment(pt, pt);
  });

  c.addEventListener("pointermove", e => {
    if (!rndIsDrawing || rndSpaceStrokeActive) return;
    if (palmReject && e.pointerType !== "pen") return;
    e.preventDefault();
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events) {
      const pt = getRndCanvasPoint(ev, c);
      const prev = rndCurStroke[rndCurStroke.length - 1];
      if (prev) drawRndSegment(prev, pt);
      rndCurStroke.push(pt);
    }
  });

  const endFn = () => {
    if (!rndIsDrawing) return;
    rndIsDrawing = false;
    if (rndCurStroke.length > 0) {
      rndStrokes.push({ color: state.theme === "dark" ? "#F7F2EC" : "#1F1A17", points: rndCurStroke });
    }
    rndCurStroke = [];
  };
  c.addEventListener("pointerup", endFn);
  c.addEventListener("pointercancel", endFn);
}

function getRndCanvasPoint(e, c) {
  const rect = c.getBoundingClientRect();
  const pressure = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.55;
  const width = Math.max(2.5, 11 * (0.35 + pressure * 1.15));
  return { x: e.clientX - rect.left, y: e.clientY - rect.top, w: width };
}

function drawRndSegment(p1, p2, color) {
  if (!rndCtx) return;
  rndCtx.strokeStyle = color || (state.theme === "dark" ? "#F7F2EC" : "#1F1A17");
  rndCtx.lineWidth = (p1.w + p2.w) / 2;
  rndCtx.beginPath();
  rndCtx.moveTo(p1.x, p1.y);
  rndCtx.lineTo(p2.x, p2.y);
  rndCtx.stroke();
}

function setupRandomCanvas() {
  rndCanvas = document.getElementById("rnd-freehand-canvas");
  const frame = document.getElementById("rnd-pad-frame");
  if (!rndCanvas || !frame) return;
  const rect = frame.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 2;
  const w = Math.max(rect.width, 280);
  const h = Math.max(rect.height, 280);
  rndCanvas.width = w * dpr;
  rndCanvas.height = h * dpr;
  rndCtx = rndCanvas.getContext("2d");
  rndCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rndCtx.lineCap = "round";
  rndCtx.lineJoin = "round";
}

function redrawRandomCanvas() {
  if (!rndCtx || !rndCanvas) return;
  const dpr = window.devicePixelRatio || 2;
  rndCtx.clearRect(0, 0, rndCanvas.width / dpr, rndCanvas.height / dpr);
  for (const s of rndStrokes) {
    for (let i = 1; i < s.points.length; i++) {
      drawRndSegment(s.points[i - 1], s.points[i], s.color);
    }
    if (s.points.length === 1) drawRndSegment(s.points[0], s.points[0], s.color);
  }
}

function clearRandomCanvas() {
  rndStrokes = [];
  redrawRandomCanvas();
}

function undoRandomCanvas() {
  rndStrokes.pop();
  redrawRandomCanvas();
}

function toggleRandomGhost() {
  rndGhostVisible = !rndGhostVisible;
  const ghost = document.getElementById("rnd-pad-ghost");
  const btn = document.getElementById("rnd-ghost-btn");
  if (ghost) ghost.classList.toggle("hidden", !rndGhostVisible || rndPadMode !== "free");
  if (btn) btn.classList.toggle("btn-soft", rndGhostVisible);
}

function renderRandomSubCharButtons() {
  const row = document.getElementById("rnd-subchar-row");
  if (!row) return;
  const chars = getRandomHanziChars();
  if (rndPadMode !== "guided" || chars.length <= 1) {
    row.classList.add("hidden");
    row.innerHTML = "";
    return;
  }
  const blind = rndHide.zh && !rndRevealed;
  row.classList.remove("hidden");
  row.innerHTML = chars
    .map((ch, i) => `
      <button class="subchar-btn ${i === rndSubCharIdx ? "active" : ""}" style="width:auto;min-width:46px;padding:0 10px;font-size:${blind ? "14px" : "24px"};" onclick="selectRandomSubChar(${i})">
        ${blind ? `Chữ ${i + 1}` : escapeHtml(ch)}
      </button>
    `)
    .join("");
}

function teardownRandomWriter() {
  clearTimeout(rndAdvanceTimer);
  rndAdvanceTimer = null;
  clearTimeout(rndFlashTimer);
  rndFlashTimer = null;
  rndWriterSession++;
  endRndSpaceStroke();
  rndSpacePenDown = false;
  document.getElementById("rnd-pad-frame")?.classList.remove("pen-down");
  if (rndWriter) {
    try { rndWriter.cancelQuiz(); } catch {}
    rndWriter = null;
  }
}

function selectRandomSubChar(i) {
  rndSubCharIdx = i;
  initRandomHanziWriter();
}

function initRandomHanziWriter() {
  const target = document.getElementById("rnd-hanzi-target");
  const statusEl = document.getElementById("rnd-pad-status");
  if (!target) return;
  teardownRandomWriter();
  target.innerHTML = "";
  const chars = getRandomHanziChars();
  if (chars.length === 0) return;
  if (rndSubCharIdx < 0 || rndSubCharIdx >= chars.length) rndSubCharIdx = 0;
  const ch = chars[rndSubCharIdx];
  const sessionId = rndWriterSession;
  const wordId = rndCurrent?.id;
  const charIdx = rndSubCharIdx;
  renderRandomSubCharButtons();

  if (typeof window.HanziWriter === "undefined") {
    if (statusEl) statusEl.textContent = "⚠️ Cần mạng để tải dữ liệu nét. Đã chuyển sang chế độ Tự do!";
    rndPadMode = "free";
    refreshRandomPadForCurrentWord();
    return;
  }

  const size = Math.min(document.getElementById("rnd-pad-frame")?.clientWidth || 320, 340);
  const strokeCol = state.theme === "dark" ? "#F7F2EC" : "#1F1A17";
  const outlineCol = state.theme === "dark" ? "#4A4038" : "#DFD4C5";
  const showOutlineNow = rndGuidedOutline;

  try {
    rndWriter = window.HanziWriter.create(target, ch, {
      width: size,
      height: size,
      padding: 16,
      showOutline: showOutlineNow,
      showCharacter: false,
      strokeColor: strokeCol,
      outlineColor: outlineCol,
      drawingColor: "#C8322B",
      highlightColor: "#16795B",
      drawingWidth: 24,
      showHintAfterMisses: 2,
      highlightOnComplete: true
    });
    startRandomQuiz(ch, sessionId, wordId, charIdx);
  } catch {
    rndPadMode = "free";
    refreshRandomPadForCurrentWord();
  }
}

function startRandomQuiz(ch, sessionId = rndWriterSession, wordId = rndCurrent?.id, charIdx = rndSubCharIdx) {
  if (!rndWriter || sessionId !== rndWriterSession) return;
  const statusEl = document.getElementById("rnd-pad-status");
  const chars = getRandomHanziChars();
  const label = rndHide.zh && !rndRevealed ? `chữ thứ ${charIdx + 1}/${chars.length}` : `chữ「${ch}」`;
  if (statusEl) {
    statusEl.textContent = touchpadMode
      ? `👆 Đưa trỏ vào khung + giữ Space lướt Touchpad (hoặc kéo chuột) để viết ${label}!`
      : `✏️ Viết ${label} đúng thứ tự nét (sai 2 lần sẽ có gợi ý nét)!`;
  }
  rndWriter.quiz({
    leniency: 1.65,
    onMistake: () => {
      if (sessionId !== rndWriterSession) return;
      playSfx("bad");
      if (statusEl) statusEl.textContent = "💡 Chưa đúng nét — thử lại hoặc bấm '▶ Xem mẫu nét' nhé!";
    },
    onCorrectStroke: data => {
      if (sessionId !== rndWriterSession) return;
      playSfx("flip");
      if (statusEl) statusEl.textContent = `👍 Chuẩn nét! Còn ${data.strokesRemaining} nét nữa...`;
    },
    onComplete: () => {
      if (sessionId !== rndWriterSession || !rndCurrent || rndCurrent.id !== wordId) return;
      playSfx("win");
      const nextIdx = charIdx + 1;
      if (nextIdx < chars.length) {
        if (statusEl) statusEl.textContent = `🎉 Xong chữ ${charIdx + 1}/${chars.length}! Đang chuyển sang chữ ${nextIdx + 1}...`;
        clearTimeout(rndAdvanceTimer);
        rndAdvanceTimer = setTimeout(() => {
          if (sessionId !== rndWriterSession || !rndCurrent || rndCurrent.id !== wordId) return;
          rndSubCharIdx = nextIdx;
          initRandomHanziWriter();
        }, 550);
      } else {
        if (statusEl) statusEl.textContent = `🎉 Xuất sắc! Bạn đã viết chuẩn toàn bộ từ「${rndCurrent.zh}」!`;
        speakRandomWord();
      }
    }
  });
}

function animateRandomStroke() {
  if (!rndWriter) return;
  clearTimeout(rndAdvanceTimer);
  const chars = getRandomHanziChars();
  const ch = chars[rndSubCharIdx] || chars[0];
  const sessionId = rndWriterSession;
  const wordId = rndCurrent?.id;
  const charIdx = rndSubCharIdx;
  rndWriter.animateCharacter({
    onComplete: () => {
      if (sessionId === rndWriterSession && rndCurrent?.id === wordId) {
        startRandomQuiz(ch, sessionId, wordId, charIdx);
      }
    }
  });
}

function restartRandomQuiz() {
  clearTimeout(rndAdvanceTimer);
  const chars = getRandomHanziChars();
  const ch = chars[rndSubCharIdx] || chars[0];
  startRandomQuiz(ch, rndWriterSession, rndCurrent?.id, rndSubCharIdx);
}

function toggleRandomGuidedOutline() {
  clearTimeout(rndFlashTimer);
  rndGuidedOutline = !rndGuidedOutline;
  if (rndWriter) {
    if (rndGuidedOutline) rndWriter.showOutline({ duration: 0 });
    else rndWriter.hideOutline({ duration: 0 });
  }
}

function refreshRandomPadForCurrentWord() {
  bindRandomPadEvents();
  const frame = document.getElementById("rnd-pad-frame");
  if (frame) frame.classList.toggle("touchpad-ready", touchpadMode);

  document.getElementById("rnd-mode-free")?.classList.toggle("active", rndPadMode === "free");
  document.getElementById("rnd-mode-guided")?.classList.toggle("active", rndPadMode === "guided");
  document.getElementById("rnd-free-controls")?.classList.toggle("hidden", rndPadMode !== "free");
  document.getElementById("rnd-guided-controls")?.classList.toggle("hidden", rndPadMode !== "guided");
  document.getElementById("rnd-freehand-canvas")?.classList.toggle("hidden", rndPadMode !== "free");
  document.getElementById("rnd-hanzi-target")?.classList.toggle("hidden", rndPadMode !== "guided");

  const ghost = document.getElementById("rnd-pad-ghost");
  const chars = getRandomHanziChars();
  if (ghost) {
    ghost.textContent = chars.join("") || (rndCurrent?.zh || "");
    ghost.classList.toggle("hidden", rndPadMode !== "free" || !rndGhostVisible);
  }
  document.getElementById("rnd-ghost-btn")?.classList.toggle("btn-soft", rndGhostVisible);

  if (rndPadMode === "free") {
    document.getElementById("rnd-subchar-row")?.classList.add("hidden");
    setupRandomCanvas();
    clearRandomCanvas();
    const st = document.getElementById("rnd-pad-status");
    if (st) {
      st.textContent = touchpadMode
        ? "👆 Đưa trỏ vào khung + giữ Space lướt Touchpad (hoặc Apple Pencil) để viết nhớ chữ → bấm '👻 So chữ mờ' kiểm tra!"
        : "✏️ Tự viết chữ Hán bằng Apple Pencil/chuột rồi bấm '👁️ Hiện đáp án' hoặc '👻 So chữ mờ' để đối chiếu!";
    }
  } else {
    initRandomHanziWriter();
  }
}

function dispatchRndGuidedMouse(type, clientX, clientY) {
  const svg = document.querySelector("#rnd-hanzi-target svg");
  if (!svg) return;
  rndSyntheticEvt = true;
  try {
    svg.dispatchEvent(
      new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX,
        clientY,
        button: 0,
        buttons: type === "mouseup" ? 0 : 1
      })
    );
  } finally {
    rndSyntheticEvt = false;
  }
}

function startRndSpaceStroke(clientX, clientY) {
  if (rndSpaceStrokeActive) return;
  rndSpaceStrokeActive = true;
  if (rndPadMode === "guided") {
    dispatchRndGuidedMouse("mousedown", clientX, clientY);
  } else {
    const c = document.getElementById("rnd-freehand-canvas");
    if (!c) return;
    rndIsDrawing = true;
    const pt = getRndCanvasPoint({ clientX, clientY, pointerType: "mouse", pressure: 0.55 }, c);
    rndCurStroke = [pt];
    drawRndSegment(pt, pt);
  }
}

function moveRndSpaceStroke(clientX, clientY) {
  if (!rndSpaceStrokeActive) return;
  if (rndPadMode === "guided") {
    dispatchRndGuidedMouse("mousemove", clientX, clientY);
  } else {
    const c = document.getElementById("rnd-freehand-canvas");
    if (!c || !rndIsDrawing) return;
    const pt = getRndCanvasPoint({ clientX, clientY, pointerType: "mouse", pressure: 0.55 }, c);
    const prev = rndCurStroke[rndCurStroke.length - 1];
    if (prev) drawRndSegment(prev, pt);
    rndCurStroke.push(pt);
  }
}

function endRndSpaceStroke() {
  if (!rndSpaceStrokeActive) return;
  rndSpaceStrokeActive = false;
  if (rndPadMode === "guided") {
    dispatchRndGuidedMouse("mouseup", rndLastClientX, rndLastClientY);
  } else if (rndIsDrawing) {
    rndIsDrawing = false;
    if (rndCurStroke.length > 0) {
      rndStrokes.push({ color: state.theme === "dark" ? "#F7F2EC" : "#1F1A17", points: rndCurStroke });
    }
    rndCurStroke = [];
  }
}

// ============================================================================
// TAB 3: WRITING STUDIO (APPLE PENCIL + HANZI WRITER + FREEHAND CALLIGRAPHY)
// ============================================================================
function renderWritingStudio() {
  const lesson = getLesson();
  if (wrWordIndex >= lesson.vocab.length) wrWordIndex = 0;

  const picker = document.getElementById("char-picker");
  let practicedWords = 0;
  picker.innerHTML = lesson.vocab.map((v, idx) => {
    const chars = [...v.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
    const allDone = chars.length > 0 && chars.every(c => state.practicedChars[c]);
    if (allDone) practicedWords++;
    return `
      <button class="char-chip ${idx === wrWordIndex ? "active" : ""} ${allDone ? "done" : ""}" onclick="selectWriteWord(${idx})">
        <span class="c-zh">${v.zh}</span>
        <span class="c-py">${v.py}</span>
      </button>
    `;
  }).join("");
  document.getElementById("wr-progress-label").textContent = `Đã luyện ${practicedWords}/${lesson.vocab.length}`;

  const word = lesson.vocab[wrWordIndex];
  const chars = [...word.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  if (wrCharIndex >= chars.length) wrCharIndex = 0;
  const activeChar = chars[wrCharIndex] || word.zh[0];

  document.getElementById("wr-word-zh").textContent = word.zh;
  document.getElementById("wr-word-py").textContent = word.py;
  document.getElementById("wr-word-vi").textContent = `${word.vi} (${word.hv})`;
  document.getElementById("wr-word-tip").textContent = `💡 ${word.tip}`;

  // Sub-character buttons (for multi-char words like 汉语, 谢谢)
  const subRow = document.getElementById("subchar-row");
  if (chars.length > 1) {
    subRow.innerHTML = chars.map((ch, i) => `
      <button class="subchar-btn ${i === wrCharIndex ? "active" : ""}" onclick="selectSubChar(${i})">${ch}</button>
    `).join("");
  } else {
    subRow.innerHTML = "";
  }

  // Update Ghost Character
  const ghost = document.getElementById("pad-ghost");
  ghost.textContent = activeChar;
  ghost.classList.toggle("hidden", writingMode === "guided" || !freehandGhostVisible);

  // Show/hide mode containers
  document.getElementById("mode-guided").classList.toggle("active", writingMode === "guided");
  document.getElementById("mode-freehand").classList.toggle("active", writingMode === "freehand");
  document.getElementById("guided-controls").classList.toggle("hidden", writingMode !== "guided");
  document.getElementById("freehand-controls").classList.toggle("hidden", writingMode !== "freehand");
  document.getElementById("hanzi-writer-target").classList.toggle("hidden", writingMode !== "guided");
  document.getElementById("freehand-canvas").classList.toggle("hidden", writingMode !== "freehand");

  endSpaceStroke();

  if (writingMode === "guided") {
    initHanziWriter(activeChar);
  } else {
    setupFreehandCanvas();
    clearCanvas();
    document.getElementById("wr-status").textContent = touchpadMode
      ? "👆 Giữ phím Space + lướt nhẹ 1 ngón trên Touchpad để viết (nhả Space để nhấc bút)!"
      : "🖌️ Bút lông cảm ứng lực sẵn sàng! Viết bằng Apple Pencil hoặc chuột.";
  }
}

function selectWriteWord(idx) {
  wrWordIndex = idx;
  wrCharIndex = 0;
  renderWritingStudio();
}

function selectSubChar(idx) {
  wrCharIndex = idx;
  renderWritingStudio();
}

function speakWriteWord() {
  const word = getLesson().vocab[wrWordIndex];
  if (word) speakZh(word.zh);
}

function setWritingMode(mode) {
  writingMode = mode;
  renderWritingStudio();
}

function togglePalmRejection() {
  palmReject = !palmReject;
  const btn = document.getElementById("btn-palm-reject");
  btn.classList.toggle("on", palmReject);
  document.getElementById("palm-state").textContent = palmReject ? "BẬT" : "TẮT";
  showToast(palmReject ? "🖊️ Đã bật chống tì tay: Chỉ nhận Apple Pencil!" : "Đã tắt lọc bút: Nhận cả ngón tay, chuột và Apple Pencil.");
}

function updateTouchpadUI() {
  const btn = document.getElementById("btn-touchpad-mode");
  const stateEl = document.getElementById("touchpad-state");
  const frame = document.getElementById("pad-frame");
  if (btn) btn.classList.toggle("on", touchpadMode);
  if (stateEl) stateEl.textContent = touchpadMode ? "BẬT" : "TẮT";
  if (frame) {
    frame.classList.toggle("touchpad-ready", touchpadMode);
    if (!touchpadMode) frame.classList.remove("pen-down");
  }
}

function toggleTouchpadMode() {
  touchpadMode = !touchpadMode;
  if (!touchpadMode) {
    spacePenDown = false;
    endSpaceStroke();
  }
  updateTouchpadUI();
  showToast(
    touchpadMode
      ? "👆 Đã bật Lướt Touchpad: Giữ phím Space + lướt nhẹ 1 ngón để viết!"
      : "Đã tắt chế độ Lướt Touchpad (Space)."
  );
}

function initHanziWriter(ch) {
  const target = document.getElementById("hanzi-writer-target");
  target.innerHTML = "";
  const statusEl = document.getElementById("wr-status");

  if (typeof window.HanziWriter === "undefined") {
    statusEl.textContent = "⚠️ Chế độ chuẩn nét cần mạng để tải dữ liệu nét. Đã chuyển sang Bút lông tự do!";
    writingMode = "freehand";
    renderWritingStudio();
    return;
  }

  const size = Math.min(document.getElementById("pad-frame").clientWidth || 360, 400);
  const strokeCol = state.theme === "dark" ? "#F7F2EC" : "#1F1A17";
  const outlineCol = state.theme === "dark" ? "#4A4038" : "#DFD4C5";

  try {
    writerInstance = window.HanziWriter.create(target, ch, {
      width: size,
      height: size,
      padding: 18,
      showOutline: guidedOutlineVisible,
      showCharacter: false,
      strokeColor: strokeCol,
      outlineColor: outlineCol,
      drawingColor: "#C8322B",
      highlightColor: "#16795B",
      drawingWidth: 26,
      showHintAfterMisses: 2,
      highlightOnComplete: true
    });
    startStrokeQuiz(ch);
  } catch {
    statusEl.textContent = "Chữ này dùng chế độ Bút lông tự do để luyện viết nhé!";
    writingMode = "freehand";
    renderWritingStudio();
  }
}

function startStrokeQuiz(ch) {
  if (!writerInstance) return;
  const statusEl = document.getElementById("wr-status");
  statusEl.textContent = touchpadMode
    ? `👆 Giữ phím Space + lướt Touchpad để viết chữ「${ch}」đúng thứ tự nét!`
    : `✏️ Tập viết chữ「${ch}」đúng thứ tự nét (sai 2 lần sẽ có gợi ý nét)!`;
  writerInstance.quiz({
    leniency: 1.65,
    onMistake: () => {
      playSfx("bad");
      statusEl.textContent = "💡 Chưa đúng nét — thử lại hoặc bấm '▶ Xem mẫu nét' nhé!";
    },
    onCorrectStroke: data => {
      playSfx("flip");
      statusEl.textContent = `👍 Chính xác! Còn ${data.strokesRemaining} nét nữa...`;
    },
    onComplete: data => {
      playSfx("win");
      const firstTime = !state.practicedChars[ch];
      state.practicedChars[ch] = true;
      addXp(firstTime ? 15 : 5, `Xuất sắc! Hoàn thành chữ「${ch}」(sai ${data.totalMistakes} lần)`);
      statusEl.textContent = `🎉 Quá đỉnh! Bạn đã viết chuẩn chữ「${ch}」!`;
      speakZh(ch);
      renderWritingStudioProgressOnly();
    }
  });
}

function renderWritingStudioProgressOnly() {
  const lesson = getLesson();
  const chips = document.querySelectorAll("#char-picker .char-chip");
  let practicedWords = 0;
  lesson.vocab.forEach((v, idx) => {
    const chars = [...v.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
    const allDone = chars.length > 0 && chars.every(c => state.practicedChars[c]);
    if (allDone) practicedWords++;
    if (chips[idx]) chips[idx].classList.toggle("done", allDone);
  });
  document.getElementById("wr-progress-label").textContent = `Đã luyện ${practicedWords}/${lesson.vocab.length}`;
}

function animateStroke() {
  if (!writerInstance) return;
  const word = getLesson().vocab[wrWordIndex];
  const chars = [...word.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  const ch = chars[wrCharIndex] || word.zh[0];
  writerInstance.animateCharacter({
    onComplete: () => startStrokeQuiz(ch)
  });
}

function restartStrokeQuiz() {
  const word = getLesson().vocab[wrWordIndex];
  const chars = [...word.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  const ch = chars[wrCharIndex] || word.zh[0];
  startStrokeQuiz(ch);
}

function toggleGuidedOutline() {
  guidedOutlineVisible = !guidedOutlineVisible;
  if (writerInstance) {
    if (guidedOutlineVisible) writerInstance.showOutline({ duration: 0 });
    else writerInstance.hideOutline({ duration: 0 });
  }
}

function nextWriteChar() {
  const lesson = getLesson();
  const word = lesson.vocab[wrWordIndex];
  const chars = [...word.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  if (wrCharIndex + 1 < chars.length) {
    wrCharIndex++;
  } else {
    wrWordIndex = (wrWordIndex + 1) % lesson.vocab.length;
    wrCharIndex = 0;
  }
  renderWritingStudio();
}

// --- Freehand Pressure-Sensitive Apple Pencil Canvas ---
function setupFreehandCanvas() {
  canvas = document.getElementById("freehand-canvas");
  const frame = document.getElementById("pad-frame");
  const rect = frame.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 2;
  const w = Math.max(rect.width, 320);
  const h = Math.max(rect.height, 320);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function dispatchGuidedMouseEvent(type, clientX, clientY) {
  const svg = document.querySelector("#hanzi-writer-target svg");
  if (!svg) return;
  isSyntheticPadEvent = true;
  try {
    const evt = new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX,
      clientY,
      button: 0,
      buttons: type === "mouseup" ? 0 : 1
    });
    svg.dispatchEvent(evt);
  } finally {
    isSyntheticPadEvent = false;
  }
}

function startSpaceStroke(clientX, clientY) {
  if (spaceStrokeActive) return;
  spaceStrokeActive = true;
  if (writingMode === "guided") {
    dispatchGuidedMouseEvent("mousedown", clientX, clientY);
  } else {
    const c = document.getElementById("freehand-canvas");
    if (!c) return;
    isDrawing = true;
    const pt = getCanvasPoint({ clientX, clientY, pointerType: "mouse", pressure: 0.55 }, c);
    currentStroke = [pt];
    drawSegment(pt, pt);
  }
}

function moveSpaceStroke(clientX, clientY) {
  if (!spaceStrokeActive) return;
  if (writingMode === "guided") {
    dispatchGuidedMouseEvent("mousemove", clientX, clientY);
  } else {
    const c = document.getElementById("freehand-canvas");
    if (!c || !isDrawing) return;
    const pt = getCanvasPoint({ clientX, clientY, pointerType: "mouse", pressure: 0.55 }, c);
    const prev = currentStroke[currentStroke.length - 1];
    if (prev) drawSegment(prev, pt);
    currentStroke.push(pt);
  }
}

function endSpaceStroke() {
  if (!spaceStrokeActive) return;
  spaceStrokeActive = false;
  if (writingMode === "guided") {
    dispatchGuidedMouseEvent("mouseup", lastPadClientX, lastPadClientY);
  } else if (isDrawing) {
    isDrawing = false;
    if (currentStroke.length > 0) {
      strokesHistory.push({ color: inkColor, points: currentStroke });
    }
    currentStroke = [];
  }
}

function bindCanvasEvents() {
  const c = document.getElementById("freehand-canvas");
  const target = document.getElementById("hanzi-writer-target");
  const frame = document.getElementById("pad-frame");

  // Track cursor inside rice-grid pad for Space + Touchpad glide writing
  if (frame) {
    const handlePadMove = e => {
      if (isSyntheticPadEvent) return;
      isPointerInPad = true;
      lastPadClientX = e.clientX;
      lastPadClientY = e.clientY;
      if (touchpadMode && currentTab === "writing" && spacePenDown && e.pointerType !== "touch") {
        if (!spaceStrokeActive) {
          startSpaceStroke(e.clientX, e.clientY);
        } else {
          moveSpaceStroke(e.clientX, e.clientY);
        }
      }
    };
    frame.addEventListener("pointerenter", handlePadMove);
    frame.addEventListener("pointermove", handlePadMove);
    frame.addEventListener("pointerleave", () => {
      isPointerInPad = false;
      if (spaceStrokeActive) endSpaceStroke();
    });
  }

  // Palm rejection guard for Hanzi Writer on iPad
  ["pointerdown", "pointermove"].forEach(evtName => {
    target.addEventListener(
      evtName,
      e => {
        if (palmReject && e.pointerType === "touch") {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  });

  // Freehand Apple Pencil Pointer Events
  c.addEventListener("pointerdown", e => {
    if (palmReject && e.pointerType !== "pen") return;
    e.preventDefault();
    c.setPointerCapture(e.pointerId);
    isDrawing = true;
    const pt = getCanvasPoint(e, c);
    currentStroke = [pt];
    drawSegment(pt, pt);
  });

  c.addEventListener("pointermove", e => {
    if (!isDrawing || spaceStrokeActive) return;
    if (palmReject && e.pointerType !== "pen") return;
    e.preventDefault();
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events) {
      const pt = getCanvasPoint(ev, c);
      const prev = currentStroke[currentStroke.length - 1];
      drawSegment(prev, pt);
      currentStroke.push(pt);
    }
  });

  const endStroke = e => {
    if (!isDrawing) return;
    isDrawing = false;
    if (currentStroke.length > 0) {
      strokesHistory.push({ color: inkColor, points: currentStroke });
    }
    currentStroke = [];
  };
  c.addEventListener("pointerup", endStroke);
  c.addEventListener("pointercancel", endStroke);
}

function getCanvasPoint(e, c) {
  const rect = c.getBoundingClientRect();
  const baseSize = Number(document.getElementById("brush-size").value) || 14;
  // Apple Pencil supplies real pressure (0..1); mouse/touch defaults to ~0.5
  const pressure = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.55;
  const width = Math.max(2.5, baseSize * (0.35 + pressure * 1.25));
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
    w: width
  };
}

function drawSegment(p1, p2, color = inkColor) {
  if (!ctx) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = (p1.w + p2.w) / 2;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
}

function redrawAllStrokes() {
  if (!ctx || !canvas) return;
  const dpr = window.devicePixelRatio || 2;
  ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  for (const s of strokesHistory) {
    for (let i = 1; i < s.points.length; i++) {
      drawSegment(s.points[i - 1], s.points[i], s.color);
    }
    if (s.points.length === 1) {
      drawSegment(s.points[0], s.points[0], s.color);
    }
  }
}

function setInkColor(col, btn) {
  inkColor = col;
  document.querySelectorAll(".ink-dot").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function toggleFreehandGhost() {
  freehandGhostVisible = !freehandGhostVisible;
  document.getElementById("pad-ghost").classList.toggle("hidden", !freehandGhostVisible);
}

function undoCanvas() {
  strokesHistory.pop();
  redrawAllStrokes();
}

function clearCanvas() {
  strokesHistory = [];
  redrawAllStrokes();
}

function markCharPracticed() {
  const word = getLesson().vocab[wrWordIndex];
  const chars = [...word.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  const ch = chars[wrCharIndex] || word.zh[0];
  state.practicedChars[ch] = true;
  playSfx("win");
  addXp(10, `Đã luyện viết chữ「${ch}」!`);
  speakZh(ch);
  renderWritingStudioProgressOnly();
}

// ============================================================================
// TAB 4: MINI-GAMES HUB (4 GAMES)
// ============================================================================
function switchGame(game) {
  clearInterval(blitzTimer);
  stopSantaGame();
  activeGame = game;
  document.querySelectorAll(".game-card-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.game === game);
  });
  startActiveGame();
}

function openSantaGame() {
  activeGame = "santa";
  switchTab("games");
  document.querySelectorAll(".game-card-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.game === "santa");
  });
}

function getGamePool() {
  const allChecked = document.getElementById("gm-all-lessons")?.checked;
  if (allChecked) return getAllVocabWithLesson();
  const lesson = getLesson();
  return lesson.vocab.map(v => ({ ...v, lessonId: lesson.id }));
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startActiveGame() {
  clearInterval(blitzTimer);
  stopSantaGame();
  if (activeGame === "match") initMatchGame();
  if (activeGame === "listen") initListenGame();
  if (activeGame === "sentence") initSentenceGame();
  if (activeGame === "blitz") initBlitzIntro();
  if (activeGame === "santa") initSantaIntro();
}

// --- Game 1: Memory Match ---
let matchSelected = null;
let matchCombo = 0;
let matchRemaining = 0;

function initMatchGame() {
  const pool = shuffleArr(getGamePool()).slice(0, 6);
  matchSelected = null;
  matchCombo = 0;
  matchRemaining = pool.length;

  const tiles = shuffleArr([
    ...pool.map((v, i) => ({ id: i, kind: "zh", label: v.zh, zh: v.zh })),
    ...pool.map((v, i) => ({ id: i, kind: "vi", label: `${v.vi}`, sub: v.py, zh: v.zh }))
  ]);

  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <div>
        <h3 style="margin:0;">🃏 Ghép Cặp Tốc Độ</h3>
        <div style="font-size:13px;color:var(--text-muted);">Chạm 1 thẻ Chữ Hán và 1 thẻ Nghĩa Việt tương ứng!</div>
      </div>
      <div style="display:flex;gap:10px;align-items:center;">
        <span class="stat-pill xp" id="match-combo">Combo x0</span>
        <button class="btn btn-sm" onclick="initMatchGame()">🔄 Ván mới</button>
      </div>
    </div>
    <div class="match-grid" id="match-grid">
      ${tiles.map((t, idx) => `
        <button class="match-tile ${t.kind}" data-idx="${idx}" data-id="${t.id}" data-kind="${t.kind}" data-zh="${t.zh}" onclick="onMatchTap(this)">
          <div>
            <div>${t.label}</div>
            ${t.sub ? `<div style="font-size:12px;color:var(--primary);margin-top:4px;">${t.sub}</div>` : ""}
          </div>
        </button>
      `).join("")}
    </div>
  `;
}

function onMatchTap(btn) {
  if (btn.classList.contains("matched")) return;
  if (btn.dataset.kind === "zh") speakZh(btn.dataset.zh);

  if (!matchSelected) {
    matchSelected = btn;
    btn.classList.add("selected");
    return;
  }
  if (matchSelected === btn) {
    btn.classList.remove("selected");
    matchSelected = null;
    return;
  }

  const prev = matchSelected;
  matchSelected = null;
  prev.classList.remove("selected");

  if (prev.dataset.id === btn.dataset.id && prev.dataset.kind !== btn.dataset.kind) {
    prev.classList.add("matched");
    btn.classList.add("matched");
    matchCombo++;
    matchRemaining--;
    playSfx("good");
    document.getElementById("match-combo").textContent = `Combo x${matchCombo} 🔥`;
    if (matchRemaining === 0) {
      playSfx("win");
      addXp(25, "Hoàn thành Ghép Cặp Tốc Độ! 🎉");
      setTimeout(() => initMatchGame(), 1200);
    }
  } else {
    matchCombo = 0;
    playSfx("bad");
    document.getElementById("match-combo").textContent = `Combo x0`;
    prev.classList.add("wrong");
    btn.classList.add("wrong");
    setTimeout(() => {
      prev.classList.remove("wrong");
      btn.classList.remove("wrong");
    }, 350);
  }
}

// --- Game 2: Listen & Pick ---
let listenTarget = null;
let listenStreak = 0;

function initListenGame() {
  const pool = getGamePool();
  const choices = shuffleArr(pool).slice(0, 4);
  listenTarget = choices[Math.floor(Math.random() * choices.length)];

  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <h3 style="margin:0;">🎧 Nghe &amp; Bắt Chữ</h3>
      <span class="stat-pill streak">Chuỗi đúng: ${listenStreak} 🔥</span>
    </div>
    <div style="text-align:center;margin:24px 0 12px;">
      <button class="btn btn-primary" style="font-size:18px;padding:16px 28px;border-radius:999px;" onclick="speakZh('${listenTarget.zh}')">
        🔊 Bấm để nghe phát âm
      </button>
      <div style="font-size:13px;color:var(--text-muted);margin-top:8px;">Nghe thật kỹ thanh điệu và chọn chữ Hán đúng bên dưới!</div>
    </div>
    <div class="quiz-options">
      ${choices.map(c => `
        <button class="quiz-opt" onclick="checkListen(this, '${c.zh}')">
          <div style="font-family:var(--font-zh-sans);font-size:30px;">${c.zh}</div>
          <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">${c.vi}</div>
        </button>
      `).join("")}
    </div>
  `;
  setTimeout(() => speakZh(listenTarget.zh), 250);
}

function checkListen(btn, zh) {
  if (zh === listenTarget.zh) {
    btn.classList.add("correct");
    listenStreak++;
    playSfx("good");
    addXp(10, `Chuẩn xác! ${listenTarget.zh} (${listenTarget.py})`);
    setTimeout(initListenGame, 850);
  } else {
    btn.classList.add("wrong");
    listenStreak = 0;
    playSfx("bad");
    showToast("Chưa đúng rồi, nghe lại nhé!");
    speakZh(listenTarget.zh);
  }
}

// --- Game 3: Sentence Builder ---
let sentenceTarget = null;
let sentencePicked = [];
let sentencePool = [];

function initSentenceGame() {
  const lesson = getLesson();
  const candidates = lesson.dialogue.filter(d => d.zh.length >= 4 && d.zh.length <= 14);
  sentenceTarget = candidates[Math.floor(Math.random() * candidates.length)] || lesson.dialogue[0];
  // Split into clean Chinese characters (ignore punctuation for tiles)
  const cleanChars = [...sentenceTarget.zh].filter(c => /[\u4e00-\u9fff]/.test(c));
  sentencePicked = [];
  sentencePool = shuffleArr(cleanChars.map((ch, idx) => ({ id: idx, ch, used: false })));
  renderSentenceGame();
}

function renderSentenceGame() {
  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <h3 style="margin:0;">🧩 Ghép Câu Hội Thoại (Bài ${currentLessonId})</h3>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm" onclick="speakZh('${sentenceTarget.zh}')">🔊 Gợi ý nghe</button>
        <button class="btn btn-sm" onclick="initSentenceGame()">⏭️ Câu khác</button>
      </div>
    </div>
    <div style="margin-top:14px;padding:14px;border-radius:14px;background:var(--gold-soft);font-weight:700;font-size:16px;">
      🇻🇳 Nghĩa cần ghép: "${sentenceTarget.vi}"
    </div>
    <div class="sentence-dropzone" id="sentence-dropzone">
      ${sentencePicked.length === 0 ? `<span style="color:var(--text-muted);font-size:14px;">Chạm vào các chữ bên dưới theo đúng thứ tự...</span>` : ""}
      ${sentencePicked.map((item, i) => `<button class="word-pill" onclick="unpickSentenceTile(${i})">${item.ch}</button>`).join("")}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
      ${sentencePool.map(item => `
        <button class="word-pill ${item.used ? "hidden" : ""}" onclick="pickSentenceTile(${item.id})">${item.ch}</button>
      `).join("")}
    </div>
    <div style="margin-top:18px;display:flex;gap:10px;">
      <button class="btn btn-primary" onclick="checkSentence()">✅ Kiểm tra đáp án</button>
      <button class="btn" onclick="resetSentencePick()">🔄 Xếp lại</button>
    </div>
  `;
}

function pickSentenceTile(id) {
  const item = sentencePool.find(x => x.id === id);
  if (!item || item.used) return;
  item.used = true;
  sentencePicked.push(item);
  playSfx("flip");
  renderSentenceGame();
}

function unpickSentenceTile(idx) {
  const [removed] = sentencePicked.splice(idx, 1);
  if (removed) removed.used = false;
  renderSentenceGame();
}

function resetSentencePick() {
  sentencePicked = [];
  sentencePool.forEach(x => (x.used = false));
  renderSentenceGame();
}

function checkSentence() {
  const expected = [...sentenceTarget.zh].filter(c => /[\u4e00-\u9fff]/.test(c)).join("");
  const actual = sentencePicked.map(x => x.ch).join("");
  if (actual === expected) {
    playSfx("win");
    speakZh(sentenceTarget.zh);
    addXp(20, "Ghép câu chuẩn xác! 🎉");
    setTimeout(initSentenceGame, 1400);
  } else {
    playSfx("bad");
    showToast(`Chưa đúng thứ tự! Thử nghe gợi ý hoặc xếp lại nhé.`);
  }
}

// --- Game 4: 60s Speed Blitz ---
let blitzScore = 0;
let blitzTime = 60;
let blitzCombo = 0;
let blitzTarget = null;

function initBlitzIntro() {
  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="text-align:center;padding:30px 12px;">
      <div style="font-size:52px;margin-bottom:8px;">⚡</div>
      <h2 style="margin:0 0 8px;">Đấu Trường 60 Giây</h2>
      <p style="color:var(--text-muted);max-width:440px;margin:0 auto 20px;">
        Trả lời thật nhanh nghĩa của từ tiếng Trung hiện ra! Trả lời đúng liên tiếp để nhân điểm Combo x2, x3 và phá kỷ lục <strong>${state.blitzHighScore || 0} điểm</strong>.
      </p>
      <button class="btn btn-primary" style="font-size:17px;padding:14px 32px;" onclick="startBlitz()">🚀 Bắt đầu ngay!</button>
    </div>
  `;
}

function startBlitz() {
  blitzScore = 0;
  blitzTime = 60;
  blitzCombo = 0;
  clearInterval(blitzTimer);
  blitzTimer = setInterval(() => {
    blitzTime--;
    const tEl = document.getElementById("blitz-time");
    if (tEl) tEl.textContent = `${blitzTime}s`;
    if (blitzTime <= 0) {
      clearInterval(blitzTimer);
      finishBlitz();
    }
  }, 1000);
  nextBlitzQuestion();
}

function nextBlitzQuestion() {
  const pool = getGamePool();
  const choices = shuffleArr(pool).slice(0, 4);
  blitzTarget = choices[Math.floor(Math.random() * choices.length)];
  const mult = blitzCombo >= 5 ? 3 : blitzCombo >= 2 ? 2 : 1;

  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <span class="stat-pill streak">⏱️ <span id="blitz-time">${blitzTime}s</span></span>
      <span class="stat-pill xp">Điểm: ${blitzScore} (x${mult})</span>
      <span class="stat-pill level">Combo: ${blitzCombo} 🔥</span>
    </div>
    <div style="text-align:center;margin:20px 0 8px;">
      <div style="font-family:var(--font-zh);font-size:64px;line-height:1.1;">${blitzTarget.zh}</div>
      <div style="color:var(--primary);font-weight:700;font-size:18px;margin-top:4px;">${blitzTarget.py}</div>
    </div>
    <div class="quiz-options">
      ${choices.map(c => `
        <button class="quiz-opt" onclick="answerBlitz('${c.zh}')">${c.vi}</button>
      `).join("")}
    </div>
  `;
}

function answerBlitz(zh) {
  if (zh === blitzTarget.zh) {
    blitzCombo++;
    const mult = blitzCombo >= 5 ? 3 : blitzCombo >= 2 ? 2 : 1;
    blitzScore += 10 * mult;
    playSfx("good");
  } else {
    blitzCombo = 0;
    playSfx("bad");
  }
  nextBlitzQuestion();
}

function finishBlitz() {
  playSfx("win");
  const isNewRecord = blitzScore > (state.blitzHighScore || 0);
  if (isNewRecord) state.blitzHighScore = blitzScore;
  const xpGain = Math.max(10, Math.round(blitzScore / 5));
  addXp(xpGain);
  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="text-align:center;padding:28px 12px;">
      <div style="font-size:56px;">${isNewRecord ? "🏆" : "🎉"}</div>
      <h2>Hết giờ! Bạn ghi được ${blitzScore} điểm</h2>
      <p style="color:var(--text-muted);">${isNewRecord ? "🔥 KỶ LỤC MỚI! Quá xuất sắc!" : `Kỷ lục hiện tại: ${state.blitzHighScore} điểm.`}</p>
      <p style="font-weight:700;color:var(--jade);">+${xpGain} XP đã được cộng vào tài khoản!</p>
      <button class="btn btn-primary" onclick="startBlitz()">🔄 Chơi lại phá kỷ lục</button>
    </div>
  `;
}

// --- Game 5: Christmas Special — Santa's Gift Drop (Noel Giao Quà 🎅🎁) ---
let santaRaf = null;
let santaWaveTimer = null;
let santaRunning = false;
let santaLocked = false;
let santaScore = 0;
let santaLives = 3;
let santaCombo = 0;
let santaCollected = 0;
let santaTargetCount = 10;
let santaShowPinyin = true;
let santaTarget = null;
let santaChoices = [];
let santaGiftY = 0;
let santaLastTs = 0;

function playXmasJingle() {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    // "Jingle Bells" opening motif: E5 E5 E5 - E5 E5 E5 - E5 G5 C5 D5 E5
    const notes = [
      [659.25, 0.0, 0.14],
      [659.25, 0.16, 0.14],
      [659.25, 0.32, 0.28],
      [659.25, 0.64, 0.14],
      [659.25, 0.80, 0.14],
      [659.25, 0.96, 0.28],
      [659.25, 1.28, 0.14],
      [783.99, 1.44, 0.14],
      [523.25, 1.60, 0.16],
      [587.33, 1.78, 0.14],
      [659.25, 1.94, 0.42]
    ];
    for (const [freq, offset, dur] of notes) {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, now + offset);
      g.gain.setValueAtTime(0.14, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(now + offset);
      o.stop(now + offset + dur + 0.02);
    }
  } catch {}
}

function stopSantaGame() {
  santaRunning = false;
  santaLocked = false;
  if (santaRaf) {
    cancelAnimationFrame(santaRaf);
    santaRaf = null;
  }
  if (santaWaveTimer) {
    clearTimeout(santaWaveTimer);
    santaWaveTimer = null;
  }
}

function initSantaIntro() {
  stopSantaGame();
  const arena = document.getElementById("game-arena");
  const pool = getGamePool();
  arena.innerHTML = `
    <div style="text-align:center;padding:24px 12px;">
      <div style="font-size:58px;line-height:1.1;">🎅🎁🎄</div>
      <h2 style="margin:10px 0 6px;">Noel Giao Quà — Phiên Bản Giáng Sinh</h2>
      <p style="color:var(--text-muted);max-width:500px;margin:0 auto 14px;">
        Ông già Noel thả 4 hộp quà mang Chữ Hán từ bầu trời tuyết! Hãy <strong>chạm đúng hộp quà</strong> (hoặc bấm phím <code>1</code>–<code>4</code>) khớp với nghĩa tiếng Việt trước khi quà chạm đất để thắp sáng đủ <strong>10 quả châu Giáng Sinh</strong>!
      </p>
      <div style="margin-bottom:16px;display:flex;justify-content:center;gap:14px;flex-wrap:wrap;align-items:center;">
        <span class="stat-pill xp">🏆 Kỷ lục Noel: ${state.santaHighScore || 0} điểm</span>
        <label style="font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
          <input type="checkbox" id="santa-py-toggle" ${santaShowPinyin ? "checked" : ""} onchange="santaShowPinyin = this.checked" />
          Hiện Pinyin trên hộp quà (dễ hơn)
        </label>
      </div>
      ${
        pool.length < 4
          ? `<p style="color:#DC2626;font-weight:700;">Bài hiện tại cần ít nhất 4 từ (hoặc bật "Trộn tất cả 15 bài" ở trên).</p>`
          : `<button class="btn btn-primary" style="font-size:16px;padding:12px 26px;" onclick="startSantaGame()">🎄 Bắt đầu hứng quà!</button>`
      }
    </div>
  `;
}

function startSantaGame() {
  stopSantaGame();
  const pool = getGamePool();
  if (pool.length < 4) {
    showToast("Cần ít nhất 4 từ để chơi — hãy bật Trộn tất cả 15 bài nhé!");
    return;
  }
  santaRunning = true;
  santaLocked = false;
  santaScore = 0;
  santaLives = 3;
  santaCombo = 0;
  santaCollected = 0;
  santaTargetCount = 10;

  const arena = document.getElementById("game-arena");
  const ornaments = Array.from({ length: santaTargetCount }, (_, i) => {
    const icons = ["🔴", "🟡", "🟢", "🔵", "⭐"];
    return `<span class="santa-ornament" id="santa-orn-${i}">${icons[i % icons.length]}</span>`;
  }).join("");

  arena.innerHTML = `
    <div class="santa-stage">
      <div class="santa-hud">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="stat-pill streak" id="santa-lives">❤️❤️❤️</span>
          <span class="stat-pill xp" id="santa-score">🎁 0 điểm</span>
          <span class="stat-pill level" id="santa-combo">Combo x0 🔥</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span style="font-size:13px;font-weight:800;color:var(--jade);" id="santa-prog">🎄 0/${santaTargetCount}</span>
          <button class="btn btn-sm" onclick="initSantaIntro()">⏹ Dừng</button>
        </div>
      </div>

      <div class="santa-target-bar">
        <div>
          <div style="font-size:12px;opacity:0.86;font-weight:700;">🎁 TÌM HỘP QUÀ MANG NGHĨA:</div>
          <div class="santa-target-meaning" id="santa-meaning">...</div>
        </div>
        <button class="btn btn-white btn-sm" onclick="speakSantaTarget()">🔊 Nghe gợi ý</button>
      </div>

      <div class="santa-sky" id="santa-sky">
        <div class="santa-sleigh">🦌🦌🛷🎅</div>
        <div id="santa-gifts-layer"></div>
        <div class="santa-feedback" id="santa-feedback"></div>
        <div class="santa-ground">${ornaments}</div>
      </div>
    </div>
  `;

  spawnSantaWave();
}

function speakSantaTarget() {
  if (santaTarget) speakZh(santaTarget.zh);
}

function showSantaFeedback(text) {
  const el = document.getElementById("santa-feedback");
  if (!el) return;
  el.textContent = text;
  el.classList.add("show");
}

function updateSantaHud() {
  const livesEl = document.getElementById("santa-lives");
  const scoreEl = document.getElementById("santa-score");
  const comboEl = document.getElementById("santa-combo");
  const progEl = document.getElementById("santa-prog");
  if (livesEl) livesEl.textContent = "❤️".repeat(Math.max(0, santaLives)) + "🤍".repeat(Math.max(0, 3 - santaLives));
  if (scoreEl) scoreEl.textContent = `🎁 ${santaScore} điểm`;
  if (comboEl) comboEl.textContent = `Combo x${santaCombo} 🔥`;
  if (progEl) progEl.textContent = `🎄 ${santaCollected}/${santaTargetCount}`;
  for (let i = 0; i < santaTargetCount; i++) {
    document.getElementById(`santa-orn-${i}`)?.classList.toggle("lit", i < santaCollected);
  }
}

function spawnSantaWave() {
  if (!santaRunning) return;
  santaLocked = false;
  const pool = getGamePool();
  santaChoices = shuffleArr(pool).slice(0, 4);
  santaTarget = santaChoices[Math.floor(Math.random() * santaChoices.length)];
  santaGiftY = 38;
  santaLastTs = 0;

  const meaningEl = document.getElementById("santa-meaning");
  if (meaningEl) {
    meaningEl.textContent = santaTarget.hv
      ? `${santaTarget.vi} (${santaTarget.hv})`
      : santaTarget.vi;
  }
  const fb = document.getElementById("santa-feedback");
  if (fb) fb.classList.remove("show");

  const tones = ["", "tone-green", "tone-blue", "tone-gold"];
  const bows = ["🎁", "🎄", "🔔", "⛄"];
  const layer = document.getElementById("santa-gifts-layer");
  if (!layer) return;

  layer.innerHTML = santaChoices
    .map((c, idx) => {
      const leftPct = idx * 25 + 2;
      return `
        <button class="gift-drop ${tones[idx]}" id="santa-gift-${idx}" style="left:${leftPct}%;top:${santaGiftY}px;" onclick="pickSantaGift(${idx})">
          <span class="gift-key">${idx + 1}</span>
          <span class="gift-bow">${bows[idx]}</span>
          <span class="gift-zh">${escapeHtml(c.zh)}</span>
          ${santaShowPinyin ? `<span class="gift-py">${escapeHtml(c.py)}</span>` : ""}
        </button>
      `;
    })
    .join("");

  updateSantaHud();
  if (santaRaf) cancelAnimationFrame(santaRaf);
  santaRaf = requestAnimationFrame(tickSantaLoop);
}

function tickSantaLoop(ts) {
  if (!santaRunning || santaLocked) return;
  if (!santaLastTs) santaLastTs = ts;
  const dt = Math.min(0.05, (ts - santaLastTs) / 1000);
  santaLastTs = ts;

  // Smooth speed: gentle at first, gently faster as player collects more gifts
  const speedPxPerSec = 36 + santaCollected * 4 + Math.min(santaCombo, 5) * 3;
  santaGiftY += speedPxPerSec * dt;

  const sky = document.getElementById("santa-sky");
  const maxY = (sky ? sky.clientHeight : 390) - 135;

  for (let i = 0; i < santaChoices.length; i++) {
    const el = document.getElementById(`santa-gift-${i}`);
    if (el) {
      const sway = Math.sin(ts / 450 + i * 1.4) * 5;
      el.style.top = `${santaGiftY}px`;
      el.style.transform = `translateX(${sway}px)`;
    }
  }

  if (santaGiftY >= maxY) {
    handleSantaMiss("❄️ Quà rơi mất rồi!");
    return;
  }

  santaRaf = requestAnimationFrame(tickSantaLoop);
}

function pickSantaGift(idx) {
  if (!santaRunning || santaLocked) return;
  const chosen = santaChoices[idx];
  if (!chosen || !santaTarget) return;

  santaLocked = true;
  if (santaRaf) {
    cancelAnimationFrame(santaRaf);
    santaRaf = null;
  }

  const btn = document.getElementById(`santa-gift-${idx}`);
  if (chosen.zh === santaTarget.zh) {
    santaCombo++;
    santaCollected++;
    const mult = santaCombo >= 5 ? 3 : santaCombo >= 2 ? 2 : 1;
    const pts = 15 * mult;
    santaScore += pts;
    if (btn) btn.classList.add("correct-pop");
    playSfx("good");
    speakZh(santaTarget.zh);
    showSantaFeedback(`✨ Chuẩn quá! ${santaTarget.zh} (${santaTarget.py}) +${pts} điểm!`);
    updateSantaHud();

    if (santaCollected >= santaTargetCount) {
      santaWaveTimer = setTimeout(() => finishSantaGame(true), 850);
    } else {
      santaWaveTimer = setTimeout(() => spawnSantaWave(), 850);
    }
  } else {
    if (btn) btn.classList.add("wrong-pop");
    const rightIdx = santaChoices.findIndex(c => c.zh === santaTarget.zh);
    document.getElementById(`santa-gift-${rightIdx}`)?.classList.add("correct-pop");
    handleSantaMiss("❌ Nhầm hộp quà rồi!");
  }
}

function handleSantaMiss(prefix) {
  santaLocked = true;
  if (santaRaf) {
    cancelAnimationFrame(santaRaf);
    santaRaf = null;
  }
  santaLives--;
  santaCombo = 0;
  playSfx("bad");
  showSantaFeedback(`${prefix} Đáp án: ${santaTarget.zh} (${santaTarget.py})`);
  updateSantaHud();

  if (santaLives <= 0) {
    santaWaveTimer = setTimeout(() => finishSantaGame(false), 1150);
  } else {
    santaWaveTimer = setTimeout(() => spawnSantaWave(), 1150);
  }
}

function finishSantaGame(won) {
  stopSantaGame();
  if (won) playXmasJingle();
  else playSfx("win");

  const isNewRecord = santaScore > (state.santaHighScore || 0);
  if (isNewRecord) state.santaHighScore = santaScore;
  const xpGain = Math.max(12, Math.round(santaScore / 5) + (won ? 20 : 0));
  addXp(xpGain);

  const arena = document.getElementById("game-arena");
  arena.innerHTML = `
    <div style="text-align:center;padding:28px 14px;">
      <div style="font-size:60px;">${won ? "🎄🎅🏆" : "⛄❄️🎁"}</div>
      <h2>${won ? "Giáng Sinh An Lành! Bạn đã giao đủ 10 món quà!" : "Hết tim rồi — Ông già Noel cổ vũ bạn thử lại!"}</h2>
      <p style="font-size:18px;font-weight:800;color:var(--primary);margin:8px 0;">Điểm số: ${santaScore} điểm</p>
      <p style="color:var(--text-muted);">${isNewRecord ? "🔥 KỶ LỤC GIÁNG SINH MỚI!" : `Kỷ lục Noel hiện tại: ${state.santaHighScore} điểm.`}</p>
      <p style="font-weight:700;color:var(--jade);">+${xpGain} XP đã được cộng vào tài khoản!</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button class="btn btn-primary" onclick="startSantaGame()">🎅 Chơi ván mới</button>
        <button class="btn" onclick="initSantaIntro()">⚙️ Đổi cài đặt Pinyin</button>
      </div>
    </div>
  `;
}

// ============================================================================
// TAB 5: DIALOGUE & GRAMMAR
// ============================================================================
function renderDialogue() {
  const lesson = getLesson();
  const list = document.getElementById("dialogue-list");
  list.innerHTML = lesson.dialogue.map((line, i) => `
    <div class="chat-bubble ${i % 2 === 1 ? "right" : ""}" onclick="speakZh('${line.zh.replace(/'/g, "\\'")}')">
      <div class="chat-spk">${line.spk} · 🔊</div>
      <div class="chat-zh">${line.zh}</div>
      ${dlHidePy ? "" : `<div class="chat-py">${line.py}</div>`}
      ${dlHideVi ? "" : `<div class="chat-vi">${line.vi}</div>`}
    </div>
  `).join("");

  const gList = document.getElementById("grammar-list");
  gList.innerHTML = lesson.grammar.map(g => `
    <div class="grammar-card">
      <h4>${g.title}</h4>
      <p>${g.desc}</p>
    </div>
  `).join("");
}

function toggleDialogueOpt(opt) {
  if (opt === "py") {
    dlHidePy = !dlHidePy;
    document.getElementById("btn-dl-py").textContent = dlHidePy ? "👁️ Hiện Pinyin" : "👁️ Ẩn Pinyin";
  } else {
    dlHideVi = !dlHideVi;
    document.getElementById("btn-dl-vi").textContent = dlHideVi ? "👁️ Hiện Dịch Việt" : "👁️ Ẩn Dịch Việt";
  }
  renderDialogue();
}

function playFullDialogue() {
  const lesson = getLesson();
  dialoguePlaying = true;
  let idx = 0;
  const playNext = () => {
    if (!dialoguePlaying || idx >= lesson.dialogue.length) {
      dialoguePlaying = false;
      return;
    }
    const line = lesson.dialogue[idx++];
    speakZh(line.zh, () => setTimeout(playNext, 350));
  };
  playNext();
}

// ============================================================================
// MODAL & PROGRESS SYNC (MAC <-> IPAD)
// ============================================================================
function openHelpModal() {
  document.getElementById("help-modal").classList.add("open");
}

function closeHelpModal() {
  document.getElementById("help-modal").classList.remove("open");
}

function exportProgress() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  navigator.clipboard?.writeText(code).then(
    () => showToast("Đã sao chép mã tiến độ! Dán sang iPad/Mac để đồng bộ."),
    () => prompt("Sao chép đoạn mã tiến độ bên dưới:", code)
  );
}

function importProgress() {
  const code = prompt("Dán mã tiến độ đã xuất từ thiết bị khác:");
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    state = Object.assign(defaultState(), parsed);
    syncCustomVocabIntoData();
    saveState();
    refreshActiveView();
    showToast("✅ Đã đồng bộ tiến độ & từ tự thêm thành công!");
    closeHelpModal();
  } catch {
    showToast("❌ Mã tiến độ không hợp lệ!");
  }
}

function resetProgress() {
  if (!confirm("Bạn chắc chắn muốn xóa toàn bộ tiến độ (gồm cả từ tự thêm) và học lại từ đầu?")) return;
  state = defaultState();
  syncCustomVocabIntoData();
  saveState();
  refreshActiveView();
  showToast("Đã đặt lại tiến độ từ đầu.");
  closeHelpModal();
}

function refreshActiveView() {
  renderRoadmap();
  if (currentTab === "flashcard") loadFlashcards();
  else if (currentTab === "random") initRandomReview();
  else if (currentTab === "writing") renderWritingStudio();
  else if (currentTab === "games") startActiveGame();
}

// ============================================================================
// CUSTOM VOCABULARY MODAL (ADD / EDIT / DELETE + SMART AI AUTO-FILL)
// ============================================================================
let vmSuggestTimer = null;
let vmSuggestAbort = null;
let vmCurrentSuggestions = [];
const vmAiCache = {};

function normalizeSearchText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .replace(/ü/gi, "u")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]/g, "");
}

function findLocalVocabSuggestions(query) {
  const raw = query.trim();
  const norm = normalizeSearchText(raw);
  const normV = norm.replace(/v/g, "u");
  if (!norm) return [];

  const seen = new Set();
  const results = [];
  for (const l of window.HAN_NGU_DATA || []) {
    for (const v of l.vocab || []) {
      if (seen.has(v.zh)) continue;
      const pyNorm = normalizeSearchText(v.py);
      const viNorm = normalizeSearchText(v.vi);
      const hvNorm = normalizeSearchText(v.hv);
      const match =
        v.zh.includes(raw) ||
        pyNorm.startsWith(norm) ||
        pyNorm.startsWith(normV) ||
        (norm.length >= 3 && (pyNorm.includes(norm) || viNorm.includes(norm) || hvNorm.includes(norm)));
      if (match) {
        seen.add(v.zh);
        results.push({ ...v, _src: "local" });
        if (results.length >= 4) return results;
      }
    }
  }
  return results;
}

function renderVocabSuggestions(items, statusText) {
  const box = document.getElementById("vm-suggest-box");
  const listEl = document.getElementById("vm-suggest-list");
  const statusEl = document.getElementById("vm-suggest-status");
  if (!box || !listEl || !statusEl) return;

  vmCurrentSuggestions = items;
  statusEl.textContent = statusText;

  if (items.length === 0) {
    listEl.innerHTML = "";
    box.classList.toggle("hidden", !statusText);
    return;
  }

  listEl.innerHTML = items
    .map((item, idx) => {
      const isLocal = item._src === "local";
      return `
        <button type="button" class="suggest-item" onclick="applyVocabSuggestion(${idx})">
          <div class="suggest-top">
            <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
              <span class="suggest-zh">${escapeHtml(item.zh)}</span>
              <span class="suggest-py">${escapeHtml(item.py)}</span>
              ${item.hv ? `<span class="suggest-hv">(${escapeHtml(item.hv)})</span>` : ""}
            </div>
            <span class="suggest-tag ${isLocal ? "local" : ""}">${isLocal ? "Có sẵn" : "✨ AI"}</span>
          </div>
          <div class="suggest-vi">${escapeHtml(item.vi)}</div>
          ${item.tip ? `<div class="suggest-tip">💡 ${escapeHtml(item.tip)}</div>` : ""}
        </button>
      `;
    })
    .join("");
  box.classList.remove("hidden");
}

function hideVocabSuggestions() {
  clearTimeout(vmSuggestTimer);
  if (vmSuggestAbort) {
    vmSuggestAbort.abort();
    vmSuggestAbort = null;
  }
  vmCurrentSuggestions = [];
  document.getElementById("vm-suggest-box")?.classList.add("hidden");
}

function applyVocabSuggestion(idx) {
  const item = vmCurrentSuggestions[idx];
  if (!item) return;
  document.getElementById("vm-zh").value = item.zh || "";
  document.getElementById("vm-py").value = item.py || "";
  document.getElementById("vm-vi").value = item.vi || "";
  document.getElementById("vm-hv").value = item.hv || "";
  document.getElementById("vm-tip").value = item.tip || "";
  document.getElementById("vm-ex-zh").value = item.ex?.zh || item.zh || "";
  document.getElementById("vm-ex-py").value = item.ex?.py || item.py || "";
  document.getElementById("vm-ex-vi").value = item.ex?.vi || item.vi || "";
  const details = document.getElementById("vm-ex-details");
  if (details && item.ex?.zh) details.open = true;
  hideVocabSuggestions();
  playSfx("flip");
  showToast(`✨ Đã tự điền đầy đủ cho「${item.zh}」!`);
}

function onVocabInputSuggest(source) {
  const inputId = source === "zh" ? "vm-zh" : source === "vi" ? "vm-vi" : "vm-py";
  const query = document.getElementById(inputId)?.value.trim() || "";
  clearTimeout(vmSuggestTimer);

  const hasHanzi = /[\u4e00-\u9fff]/.test(query);
  if (!query || (!hasHanzi && query.length < 2)) {
    hideVocabSuggestions();
    return;
  }

  const localMatches = findLocalVocabSuggestions(query);
  const cacheKey = normalizeSearchText(query);

  if (vmAiCache[cacheKey]) {
    const merged = mergeSuggestions(vmAiCache[cacheKey], localMatches);
    renderVocabSuggestions(merged, "✨ Gợi ý tự điền (chạm để điền toàn bộ)");
    return;
  }

  if (localMatches.length > 0) {
    renderVocabSuggestions(localMatches, "📚 Từ có sẵn · Đang tìm thêm gợi ý AI...");
  } else {
    renderVocabSuggestions([], "⏳ Đang tìm gợi ý tiếng Trung bằng AI...");
  }

  vmSuggestTimer = setTimeout(() => {
    fetchAiVocabSuggestions(query, localMatches);
  }, 650);
}

function triggerAiVocabSuggest() {
  const py = document.getElementById("vm-py")?.value.trim() || "";
  const zh = document.getElementById("vm-zh")?.value.trim() || "";
  const vi = document.getElementById("vm-vi")?.value.trim() || "";
  const query = py || zh || vi;
  if (!query) {
    showToast("Hãy nhập Pinyin, Chữ Hán hoặc Nghĩa Việt trước để AI gợi ý!");
    document.getElementById("vm-py")?.focus();
    return;
  }
  clearTimeout(vmSuggestTimer);
  const localMatches = findLocalVocabSuggestions(query);
  fetchAiVocabSuggestions(query, localMatches, true);
}

function mergeSuggestions(aiItems, localItems) {
  const seen = new Set();
  const out = [];
  for (const item of [...aiItems, ...localItems]) {
    if (!item || !item.zh || seen.has(item.zh)) continue;
    seen.add(item.zh);
    out.push(item);
    if (out.length >= 6) break;
  }
  return out;
}

async function fetchAiVocabSuggestions(query, localMatches = [], forceNotify = false) {
  const cacheKey = normalizeSearchText(query);
  if (vmAiCache[cacheKey] && !forceNotify) {
    const merged = mergeSuggestions(vmAiCache[cacheKey], localMatches);
    renderVocabSuggestions(merged, "✨ Gợi ý tự điền (chạm để điền toàn bộ)");
    return;
  }

  if (vmSuggestAbort) vmSuggestAbort.abort();
  vmSuggestAbort = new AbortController();

  const aiBtn = document.getElementById("vm-ai-btn");
  if (aiBtn) aiBtn.disabled = true;
  renderVocabSuggestions(localMatches, "⏳ Đang hỏi AI gợi ý Chữ Hán, Nghĩa & Mẹo nhớ...");

  try {
    const lessonId = Number(document.getElementById("vm-lesson")?.value) || currentLessonId;
    const lesson = getLesson(lessonId);
    const res = await fetch("/api/suggest-vocab", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        lessonTitle: lesson ? `Bài ${lesson.id}: ${lesson.titleZh} - ${lesson.titleVi}` : ""
      }),
      signal: vmSuggestAbort.signal
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }

    const aiItems = (Array.isArray(data.suggestions) ? data.suggestions : []).map(item => ({
      ...item,
      _src: "ai"
    }));
    if (aiItems.length > 0) {
      vmAiCache[cacheKey] = aiItems;
    }

    const merged = mergeSuggestions(aiItems, localMatches);
    if (merged.length > 0) {
      renderVocabSuggestions(merged, "✨ Gợi ý tự điền (chạm vào 1 từ để điền toàn bộ)");
    } else {
      renderVocabSuggestions([], "Không tìm thấy từ phù hợp — bạn có thể tự nhập bên dưới.");
    }
  } catch (err) {
    if (err.name === "AbortError") return;
    if (localMatches.length > 0) {
      renderVocabSuggestions(localMatches, "📚 Gợi ý có sẵn (AI tạm không khả dụng offline)");
    } else {
      renderVocabSuggestions([], "");
      if (forceNotify) showToast("⚠️ Không gọi được AI lúc này (cần mạng trên web Netlify).");
    }
  } finally {
    if (aiBtn) aiBtn.disabled = false;
  }
}

function openVocabModal(lessonId = currentLessonId, customId = "") {
  const modal = document.getElementById("vocab-modal");
  if (!modal) return;
  const lessonSel = document.getElementById("vm-lesson");
  const titleEl = document.getElementById("vm-title");
  const submitBtn = document.getElementById("vm-submit-btn");

  hideVocabSuggestions();
  document.getElementById("vocab-form").reset();
  const details = document.getElementById("vm-ex-details");
  if (details) details.open = false;
  document.getElementById("vm-edit-id").value = customId || "";
  document.getElementById("vm-edit-lesson").value = customId ? String(lessonId) : "";
  if (lessonSel) lessonSel.value = String(lessonId || currentLessonId);

  if (customId) {
    const list = (state.customVocab && state.customVocab[lessonId]) || [];
    const item = list.find(v => v.id === customId);
    if (item) {
      titleEl.textContent = "✏️ Chỉnh sửa từ đã thêm";
      submitBtn.textContent = "💾 Lưu thay đổi";
      document.getElementById("vm-zh").value = item.zh || "";
      document.getElementById("vm-py").value = item.py || "";
      document.getElementById("vm-vi").value = item.vi || "";
      document.getElementById("vm-hv").value = item.hv || "";
      document.getElementById("vm-tip").value = item.tip || "";
      document.getElementById("vm-ex-zh").value = item.ex?.zh || "";
      document.getElementById("vm-ex-py").value = item.ex?.py || "";
      document.getElementById("vm-ex-vi").value = item.ex?.vi || "";
    }
  } else {
    titleEl.textContent = "➕ Thêm từ mới vào bài";
    submitBtn.textContent = "💾 Lưu từ mới";
  }

  modal.classList.add("open");
  setTimeout(() => document.getElementById("vm-py")?.focus(), 40);
}

function closeVocabModal() {
  hideVocabSuggestions();
  document.getElementById("vocab-modal")?.classList.remove("open");
}

function previewVocabModalZh() {
  const zh = document.getElementById("vm-zh")?.value.trim();
  if (!zh) {
    showToast("Hãy nhập Chữ Hán trước để nghe thử phát âm!");
    return;
  }
  speakZh(zh);
}

function saveCustomVocab(e) {
  e.preventDefault();
  const lessonId = Number(document.getElementById("vm-lesson").value) || currentLessonId;
  const editId = document.getElementById("vm-edit-id").value.trim();
  const oldLessonId = Number(document.getElementById("vm-edit-lesson").value) || lessonId;

  const zh = document.getElementById("vm-zh").value.trim();
  const py = document.getElementById("vm-py").value.trim();
  const vi = document.getElementById("vm-vi").value.trim();
  const hv = document.getElementById("vm-hv").value.trim().toUpperCase();
  const tip = document.getElementById("vm-tip").value.trim();
  const exZh = document.getElementById("vm-ex-zh").value.trim() || zh;
  const exPy = document.getElementById("vm-ex-py").value.trim() || py;
  const exVi = document.getElementById("vm-ex-vi").value.trim() || vi;

  if (!zh || !py || !vi) {
    showToast("⚠️ Vui lòng điền đủ Chữ Hán, Pinyin và Nghĩa tiếng Việt!");
    return;
  }

  if (!state.customVocab || typeof state.customVocab !== "object") {
    state.customVocab = {};
  }

  const wordObj = {
    id: editId || `cv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    zh,
    py,
    hv,
    vi,
    tip: tip || "Từ tự thêm — hãy luyện nghe và tập viết để nhớ sâu!",
    ex: { zh: exZh, py: exPy, vi: exVi },
    custom: true
  };

  if (editId) {
    // Remove from old lesson if moved or updating in place
    const oldList = Array.isArray(state.customVocab[oldLessonId]) ? state.customVocab[oldLessonId] : [];
    const idx = oldList.findIndex(v => v.id === editId);
    if (oldLessonId === lessonId && idx >= 0) {
      oldList[idx] = wordObj;
      state.customVocab[lessonId] = oldList;
    } else {
      if (idx >= 0) oldList.splice(idx, 1);
      state.customVocab[oldLessonId] = oldList;
      if (!Array.isArray(state.customVocab[lessonId])) state.customVocab[lessonId] = [];
      state.customVocab[lessonId].push(wordObj);
    }
    showToast(`✅ Đã cập nhật từ「${zh}」trong Bài ${lessonId}!`);
  } else {
    if (!Array.isArray(state.customVocab[lessonId])) state.customVocab[lessonId] = [];
    state.customVocab[lessonId].push(wordObj);
    playSfx("good");
    showToast(`✅ Đã thêm「${zh}」vào Bài ${lessonId}!`);
  }

  syncCustomVocabIntoData();
  saveState();
  closeVocabModal();

  if (lessonId !== currentLessonId) {
    selectLesson(lessonId);
  } else {
    refreshActiveView();
  }
}

function deleteCustomVocab(lessonId, customId) {
  const list = (state.customVocab && state.customVocab[lessonId]) || [];
  const item = list.find(v => v.id === customId);
  if (!item) return;
  if (!confirm(`Xóa từ tự thêm「${item.zh} (${item.vi})」khỏi Bài ${lessonId}?`)) return;

  state.customVocab[lessonId] = list.filter(v => v.id !== customId);
  syncCustomVocabIntoData();
  saveState();
  refreshActiveView();
  showToast(`🗑️ Đã xóa từ「${item.zh}」.`);
}

// Keyboard shortcuts on Mac (Flashcard flip + Touchpad Space-to-write + Santa game 1-4)
document.addEventListener("keydown", e => {
  if (document.getElementById("vocab-modal")?.classList.contains("open")) {
    if (e.code === "Escape") closeVocabModal();
    return;
  }
  if (currentTab === "games" && activeGame === "santa" && santaRunning && !santaLocked) {
    if (["1", "2", "3", "4"].includes(e.key)) {
      e.preventDefault();
      pickSantaGift(Number(e.key) - 1);
      return;
    }
  }
  if (currentTab === "flashcard" && e.code === "Space" && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    flipCard();
    return;
  }
  if (currentTab === "random" && !["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
    if (e.code === "Space") {
      e.preventDefault();
      if (rndPadEnabled && touchpadMode && rndPointerInPad) {
        if (!e.repeat && !rndSpacePenDown) {
          rndSpacePenDown = true;
          document.getElementById("rnd-pad-frame")?.classList.add("pen-down");
          if (!rndSpaceStrokeActive) startRndSpaceStroke(rndLastClientX, rndLastClientY);
        }
      } else if (!e.repeat) {
        toggleRandomReveal();
      }
      return;
    }
    if (e.code === "ArrowRight") {
      e.preventDefault();
      nextRandomWord();
      return;
    }
    if (e.code === "KeyH") {
      e.preventDefault();
      showRandomHint();
      return;
    }
    if (e.code === "Enter" && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      excludeCurrentRandomWord();
      return;
    }
  }
  if (currentTab === "writing" && touchpadMode && e.code === "Space") {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    e.preventDefault();
    if (!e.repeat && !spacePenDown) {
      spacePenDown = true;
      document.getElementById("pad-frame")?.classList.add("pen-down");
      if (isPointerInPad && !spaceStrokeActive) {
        startSpaceStroke(lastPadClientX, lastPadClientY);
      }
    }
  }
});

document.addEventListener("keyup", e => {
  if (e.code === "Space" && spacePenDown) {
    e.preventDefault();
    spacePenDown = false;
    document.getElementById("pad-frame")?.classList.remove("pen-down");
    endSpaceStroke();
  }
  if (e.code === "Space" && rndSpacePenDown) {
    e.preventDefault();
    rndSpacePenDown = false;
    document.getElementById("rnd-pad-frame")?.classList.remove("pen-down");
    endRndSpaceStroke();
  }
});

window.addEventListener("blur", () => {
  if (spacePenDown || spaceStrokeActive) {
    spacePenDown = false;
    document.getElementById("pad-frame")?.classList.remove("pen-down");
    endSpaceStroke();
  }
  if (rndSpacePenDown || rndSpaceStrokeActive) {
    rndSpacePenDown = false;
    document.getElementById("rnd-pad-frame")?.classList.remove("pen-down");
    endRndSpaceStroke();
  }
});

// Boot App
window.addEventListener("DOMContentLoaded", () => {
  syncCustomVocabIntoData();
  applyTheme();
  applyXmasTheme();
  document.documentElement.setAttribute("data-tab", currentTab);
  initVoices();
  populateLessonSelects();
  bindCanvasEvents();
  renderRoadmap();
  // Auto-enable palm rejection on iPadOS, or Space+Touchpad glide mode on Mac/desktop
  const isIpad = /iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIpad) {
    palmReject = true;
    const btn = document.getElementById("btn-palm-reject");
    if (btn) {
      btn.classList.add("on");
      document.getElementById("palm-state").textContent = "BẬT";
    }
    touchpadMode = false;
  } else {
    touchpadMode = true;
  }
  updateTouchpadUI();

  // Register Offline PWA Service Worker (auto-reload once when a new version activates)
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then(reg => reg.update().catch(() => {}))
      .catch(() => {});
  }
});
