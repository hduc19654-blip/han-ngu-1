import { GoogleGenAI } from "@google/genai";

export default async (req) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const query = String(body?.query || "").trim();
  const lessonTitle = String(body?.lessonTitle || "").trim();

  if (!query || query.length > 80) {
    return Response.json({ error: "Query must be between 1 and 80 characters" }, { status: 400 });
  }

  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_GEMINI_BASE_URL) {
    return Response.json(
      { error: "AI Gateway chưa được kích hoạt trên môi trường này." },
      { status: 503 }
    );
  }

  try {
    const genAI = new GoogleGenAI({});
    const prompt = `Bạn là giáo viên dạy tiếng Trung sơ cấp cho người Việt (Giáo trình Hán Ngữ 1).
Người học đang tìm từ vựng để thêm vào bài học${lessonTitle ? ` (${lessonTitle})` : ""}.
Từ khóa người học nhập (có thể là Pinyin có dấu hoặc không dấu, Chữ Hán, hoặc Nghĩa tiếng Việt): "${query}"

Hãy gợi ý 3 đến 5 từ vựng tiếng Trung Giản thể phổ biến và phù hợp nhất với từ khóa trên.
Trả về ĐÚNG định dạng JSON sau (không kèm markdown hay giải thích ngoài JSON):
{
  "suggestions": [
    {
      "zh": "Chữ Hán giản thể (VD: 老师)",
      "py": "Pinyin có dấu thanh điệu chuẩn (VD: lǎoshī)",
      "hv": "ÂM HÁN-VIỆT VIẾT HOA (VD: LÃO SƯ)",
      "vi": "Nghĩa tiếng Việt ngắn gọn, tự nhiên (VD: thầy giáo, cô giáo)",
      "tip": "Mẹo chiết tự / nhớ nhanh cực dễ hiểu cho người Việt, tối đa 1-2 câu (VD: 老 (già/lâu năm) + 师 (thầy) → người có kinh nghiệm dạy học là 'thầy/cô giáo'.)",
      "ex": {
        "zh": "Câu ví dụ ngắn trình độ Hán Ngữ 1-2 (VD: 老师好！)",
        "py": "Pinyin câu ví dụ có dấu chuẩn (VD: Lǎoshī hǎo!)",
        "vi": "Nghĩa tiếng Việt câu ví dụ (VD: Em chào thầy/cô!)"
      }
    }
  ]
}`;

    const modelsToTry = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.1-flash-lite"];
    let result = null;
    let lastErr = null;
    for (const model of modelsToTry) {
      try {
        result = await genAI.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            temperature: 0.3
          }
        });
        break;
      } catch (e) {
        lastErr = e;
      }
    }
    if (!result) throw lastErr || new Error("No Gemini model available");

    const text = result.text?.trim() || "{}";
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : { suggestions: [] };
    }

    const suggestions = Array.isArray(parsed?.suggestions)
      ? parsed.suggestions
          .filter((item) => item && item.zh && item.py && item.vi)
          .slice(0, 5)
          .map((item) => ({
            zh: String(item.zh).trim(),
            py: String(item.py).trim(),
            hv: String(item.hv || "").trim().toUpperCase(),
            vi: String(item.vi).trim(),
            tip: String(item.tip || "").trim(),
            ex: {
              zh: String(item.ex?.zh || item.zh).trim(),
              py: String(item.ex?.py || item.py).trim(),
              vi: String(item.ex?.vi || item.vi).trim()
            }
          }))
      : [];

    return Response.json({ suggestions });
  } catch (err) {
    return Response.json(
      { error: "Không thể gọi AI gợi ý lúc này.", detail: String(err?.message || err) },
      { status: 500 }
    );
  }
};

export const config = {
  path: "/api/suggest-vocab"
};
