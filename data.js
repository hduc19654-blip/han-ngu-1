// Dữ liệu đầy đủ 15 bài — Giáo trình Hán ngữ 1 (Tập 1 Quyển Thượng - Phiên bản 3)
// Mỗi từ gồm: zh (Chữ Hán), py (Pinyin), hv (Hán-Việt), vi (Nghĩa), tip (Mẹo chiết tự nhớ nhanh), ex (Ví dụ)

window.HAN_NGU_DATA = [
  {
    id: 1,
    titleZh: "你好",
    titlePy: "Nǐ hǎo",
    titleVi: "Xin chào",
    icon: "👋",
    color: "#C8322B",
    vocab: [
      { zh: "你", py: "nǐ", hv: "NHĨ", vi: "bạn, anh, chị", tip: "Bộ Nhân đứng (亻 người) + 尔 → người đối diện trước mặt là 'bạn'.", ex: { zh: "你好！", py: "Nǐ hǎo!", vi: "Xin chào!" } },
      { zh: "好", py: "hǎo", hv: "HẢO", vi: "tốt, khỏe, hay", tip: "女 (phụ nữ) + 子 (con cái) → có vợ có con là điều 'tốt đẹp'!", ex: { zh: "你很好。", py: "Nǐ hěn hǎo.", vi: "Bạn rất tốt." } },
      { zh: "一", py: "yī", hv: "NHẤT", vi: "số 1", tip: "Một nét ngang duy nhất = số 1.", ex: { zh: "一、五、八", py: "Yī, wǔ, bā", vi: "1, 5, 8" } },
      { zh: "五", py: "wǔ", hv: "NGŨ", vi: "số 5", tip: "Hình giống bàn tay 5 ngón đang đan lại.", ex: { zh: "五口人", py: "Wǔ kǒu rén", vi: "Năm người" } },
      { zh: "八", py: "bā", hv: "BÁT", vi: "số 8", tip: "Hai nét phẩy-mác tách ra như số 8 (phát tài).", ex: { zh: "八块", py: "Bā kuài", vi: "8 đồng" } },
      { zh: "大", py: "dà", hv: "ĐẠI", vi: "to, lớn", tip: "Người (人) dang rộng hai tay ra → rất 'to lớn'!", ex: { zh: "大马", py: "Dà mǎ", vi: "Ngựa to" } },
      { zh: "不", py: "bù", hv: "BẤT", vi: "không", tip: "Giống con chim bay lên trời nhưng bị chặn lại → 'không' được.", ex: { zh: "不大", py: "Bú dà", vi: "Không to" } },
      { zh: "口", py: "kǒu", hv: "KHẨU", vi: "miệng; (lượng từ nhân khẩu)", tip: "Hình vuông y như cái 'miệng' đang mở.", ex: { zh: "一口", py: "Yì kǒu", vi: "Một ngụm / một miệng" } },
      { zh: "白", py: "bái", hv: "BẠCH", vi: "trắng", tip: "Mặt trời (日) thêm một tia sáng phía trên → sáng 'trắng'.", ex: { zh: "白马", py: "Bái mǎ", vi: "Ngựa trắng" } },
      { zh: "女", py: "nǚ", hv: "NỮ", vi: "nữ, phụ nữ", tip: "Hình dáng người phụ nữ đang ngồi duyên dáng chắp tay.", ex: { zh: "女老师", py: "Nǚ lǎoshī", vi: "Cô giáo (giáo viên nữ)" } },
      { zh: "马", py: "mǎ", hv: "MÃ", vi: "con ngựa", tip: "Nhìn nghiêng giống đầu, bờm và lưng con ngựa đang phi.", ex: { zh: "好马", py: "Hǎo mǎ", vi: "Ngựa tốt" } }
    ],
    dialogue: [
      { spk: "A", zh: "你好！", py: "Nǐ hǎo!", vi: "Xin chào!" },
      { spk: "B", zh: "你好！", py: "Nǐ hǎo!", vi: "Xin chào!" },
      { spk: "A", zh: "你好吗？", py: "Nǐ hǎo ma?", vi: "Bạn khỏe không?" },
      { spk: "B", zh: "我很好。", py: "Wǒ hěn hǎo.", vi: "Tôi rất khỏe." }
    ],
    grammar: [
      { title: "Biến điệu của 2 thanh 3 đi liền nhau", desc: "Khi hai âm tiết thanh 3 đứng cạnh nhau, âm thứ nhất đọc thành thanh 2 (nhưng vẫn viết dấu thanh 3). VD: 你好 nǐ hǎo → đọc là ní hǎo." },
      { title: "Biến điệu của 不 (bù)", desc: "Khi 不 đứng trước thanh 4, đọc thành thanh 2 (bú). VD: 不大 bú dà (không to)." },
      { title: "Tính từ đứng trước danh từ", desc: "Ngược với tiếng Việt: tính từ + danh từ. VD: 白马 (ngựa trắng), 大马 (ngựa to)." }
    ]
  },
  {
    id: 2,
    titleZh: "汉语不太难",
    titlePy: "Hànyǔ bú tài nán",
    titleVi: "Tiếng Hán không khó lắm",
    icon: "📚",
    color: "#D97706",
    vocab: [
      { zh: "忙", py: "máng", hv: "MANG", vi: "bận, bận rộn", tip: "Bộ Tâm (忄 trái tim) + 亡 (mất) → 'bận' đến mức mất cả tâm trí!", ex: { zh: "你忙吗？", py: "Nǐ máng ma?", vi: "Bạn có bận không?" } },
      { zh: "吗", py: "ma", hv: "MA", vi: "(trợ từ nghi vấn) không?", tip: "Bộ Khẩu (口 miệng) + 马 (ngựa) → mở miệng hỏi '...không?'.", ex: { zh: "你好吗？", py: "Nǐ hǎo ma?", vi: "Bạn khỏe không?" } },
      { zh: "很", py: "hěn", hv: "NGẬN", vi: "rất", tip: "Đứng trước tính từ để làm câu tiếng Trung tự nhiên hơn.", ex: { zh: "我很忙。", py: "Wǒ hěn máng.", vi: "Tôi rất bận." } },
      { zh: "汉语", py: "Hànyǔ", hv: "HÁN NGỮ", vi: "tiếng Hán, tiếng Trung", tip: "汉 (Hán) + 语 (Ngôn ngữ - có bộ Ngôn 讠 lời nói).", ex: { zh: "汉语不太难。", py: "Hànyǔ bú tài nán.", vi: "Tiếng Hán không khó lắm." } },
      { zh: "难", py: "nán", hv: "NAN", vi: "khó", tip: "又 (tay) + 隹 (chim đuôi ngắn) → bắt chim bằng tay thật 'khó'!", ex: { zh: "汉语难吗？", py: "Hànyǔ nán ma?", vi: "Tiếng Hán có khó không?" } },
      { zh: "太", py: "tài", hv: "THÁI", vi: "quá, lắm", tip: "Chữ 大 (to) thêm một chấm ở dưới → to 'quá'!", ex: { zh: "太好了！", py: "Tài hǎo le!", vi: "Tốt quá rồi!" } },
      { zh: "爸爸", py: "bàba", hv: "BA BA", vi: "bố, ba", tip: "Trên là 父 (phụ - cha), dưới là 巴 (âm đọc ba).", ex: { zh: "爸爸很忙。", py: "Bàba hěn máng.", vi: "Bố rất bận." } },
      { zh: "妈妈", py: "māma", hv: "MA MA", vi: "mẹ, má", tip: "女 (phụ nữ) + 马 (âm đọc ma) → người phụ nữ gọi là 'mẹ'.", ex: { zh: "妈妈很好。", py: "Māma hěn hǎo.", vi: "Mẹ rất khỏe." } },
      { zh: "他", py: "tā", hv: "THA", vi: "anh ấy, ông ấy", tip: "Bộ Nhân đứng (亻) chỉ nam giới + 也.", ex: { zh: "他很忙。", py: "Tā hěn máng.", vi: "Anh ấy rất bận." } },
      { zh: "她", py: "tā", hv: "THA", vi: "cô ấy, chị ấy", tip: "Bộ Nữ (女) chỉ nữ giới + 也.", ex: { zh: "她不太忙。", py: "Tā bú tài máng.", vi: "Cô ấy không bận lắm." } },
      { zh: "男", py: "nán", hv: "NAM", vi: "nam giới, đàn ông", tip: "田 (ruộng) + 力 (sức lực) → người dùng sức làm ruộng là 'nam'.", ex: { zh: "男同学", py: "Nán tóngxué", vi: "Bạn học nam" } },
      { zh: "哥哥", py: "gēge", hv: "CA CA", vi: "anh trai", tip: "Hai chữ 可 xếp chồng lên nhau → 'anh trai' gánh vác gấp đôi.", ex: { zh: "我哥哥很忙。", py: "Wǒ gēge hěn máng.", vi: "Anh trai tôi rất bận." } },
      { zh: "弟弟", py: "dìdi", hv: "ĐỆ ĐỆ", vi: "em trai", tip: "Chữ 弟 có hai sừng nhỏ ở trên như cậu 'em trai' tinh nghịch.", ex: { zh: "弟弟很好。", py: "Dìdi hěn hǎo.", vi: "Em trai rất khỏe." } },
      { zh: "妹妹", py: "mèimei", hv: "MUỘI MUỘI", vi: "em gái", tip: "女 (phụ nữ) + 未 (chưa lớn hẳn) → 'em gái'.", ex: { zh: "妹妹不太忙。", py: "Mèimei bú tài máng.", vi: "Em gái không bận lắm." } }
    ],
    dialogue: [
      { spk: "A", zh: "你忙吗？", py: "Nǐ máng ma?", vi: "Bạn có bận không?" },
      { spk: "B", zh: "很忙。", py: "Hěn máng.", vi: "Rất bận." },
      { spk: "A", zh: "汉语难吗？", py: "Hànyǔ nán ma?", vi: "Tiếng Hán có khó không?" },
      { spk: "B", zh: "不太难。", py: "Bú tài nán.", vi: "Không khó lắm." }
    ],
    grammar: [
      { title: "Câu hỏi Có - Không với 吗 (ma)", desc: "Thêm 吗 vào cuối câu trần thuật để tạo câu hỏi. VD: 你忙吗？(Bạn bận không?)" },
      { title: "Phó từ chỉ mức độ 很 và 不太", desc: "很 (rất) + Tính từ; 不太 (không... lắm) + Tính từ. VD: 汉语不太难。" },
      { title: "Phân biệt 他 và 她", desc: "Cùng đọc là tā: 他 (bộ 亻) dùng cho nam, 她 (bộ 女) dùng cho nữ." }
    ]
  },
  {
    id: 3,
    titleZh: "明天见",
    titlePy: "Míngtiān jiàn",
    titleVi: "Ngày mai gặp lại",
    icon: "🌅",
    color: "#0D9488",
    vocab: [
      { zh: "学", py: "xué", hv: "HỌC", vi: "học", tip: "Ba chấm trên mái nhà (冖) + 子 (đứa trẻ) → trẻ nhỏ ở trong nhà 'học'.", ex: { zh: "你学汉语吗？", py: "Nǐ xué Hànyǔ ma?", vi: "Bạn học tiếng Hán à?" } },
      { zh: "英语", py: "Yīngyǔ", hv: "ANH NGỮ", vi: "tiếng Anh", tip: "英 (nước Anh) + 语 (ngôn ngữ).", ex: { zh: "我学英语。", py: "Wǒ xué Yīngyǔ.", vi: "Tôi học tiếng Anh." } },
      { zh: "对", py: "duì", hv: "ĐỐI", vi: "đúng", tip: "又 (bàn tay) + 寸 (thước tấc) → làm việc có chừng mực là 'đúng'.", ex: { zh: "对，我去北京。", py: "Duì, wǒ qù Běijīng.", vi: "Đúng, tôi đi Bắc Kinh." } },
      { zh: "明天", py: "míngtiān", hv: "MINH THIÊN", vi: "ngày mai", tip: "明 = 日 (mặt trời) + 月 (mặt trăng) → sáng rõ, ngày mới là 'ngày mai'.", ex: { zh: "明天见！", py: "Míngtiān jiàn!", vi: "Ngày mai gặp lại!" } },
      { zh: "见", py: "jiàn", hv: "KIẾN", vi: "gặp, thấy", tip: "Con mắt (目 rút gọn) trên đôi chân (儿) → đi tới để 'gặp'.", ex: { zh: "明天见！", py: "Míngtiān jiàn!", vi: "Mai gặp nhé!" } },
      { zh: "去", py: "qù", hv: "KHỨ", vi: "đi", tip: "土 (đất) + 厶 → rời khỏi mặt đất mà 'đi'.", ex: { zh: "你去哪儿？", py: "Nǐ qù nǎr?", vi: "Bạn đi đâu?" } },
      { zh: "邮局", py: "yóujú", hv: "BƯU CỤC", vi: "bưu điện", tip: "邮 (bưu chính) + 局 (cục/cơ quan).", ex: { zh: "我去邮局寄信。", py: "Wǒ qù yóujú jì xìn.", vi: "Tôi đi bưu điện gửi thư." } },
      { zh: "寄", py: "jì", hv: "KÝ", vi: "gửi (thư, đồ)", tip: "Mái nhà (宀) + 奇 → gửi gắm đồ đạc đi xa.", ex: { zh: "寄信", py: "Jì xìn", vi: "Gửi thư" } },
      { zh: "信", py: "xìn", hv: "TÍN", vi: "thư, bức thư; tin tưởng", tip: "亻 (người) + 言 (lời nói) → lời nói của người viết ra là 'thư' / 'chữ tín'.", ex: { zh: "我去寄信。", py: "Wǒ qù jì xìn.", vi: "Tôi đi gửi thư." } },
      { zh: "银行", py: "yínháng", hv: "NGÂN HÀNG", vi: "ngân hàng", tip: "银 (bạc - bộ Kim 钅) + 行 (hàng/cửa hiệu).", ex: { zh: "我去银行取钱。", py: "Wǒ qù yínháng qǔ qián.", vi: "Tôi đi ngân hàng rút tiền." } },
      { zh: "取", py: "qǔ", hv: "THỦ", vi: "rút, lấy", tip: "耳 (tai) + 又 (tay) → dùng tay cầm 'lấy'.", ex: { zh: "取钱", py: "Qǔ qián", vi: "Rút tiền" } },
      { zh: "钱", py: "qián", hv: "TIỀN", vi: "tiền", tip: "Bộ Kim (钅 kim loại) + 戋 → kim loại quý dùng làm 'tiền'.", ex: { zh: "我去取钱。", py: "Wǒ qù yínháng qǔ qián.", vi: "Tôi đi rút tiền." } },
      { zh: "北京", py: "Běijīng", hv: "BẮC KINH", vi: "Bắc Kinh", tip: "北 (phương Bắc) + 京 (kinh đô).", ex: { zh: "我去北京。", py: "Wǒ qù Běijīng.", vi: "Tôi đi Bắc Kinh." } }
    ],
    dialogue: [
      { spk: "A", zh: "你学英语吗？", py: "Nǐ xué Yīngyǔ ma?", vi: "Bạn học tiếng Anh à?" },
      { spk: "B", zh: "不，学汉语。", py: "Bù, xué Hànyǔ.", vi: "Không, học tiếng Hán." },
      { spk: "A", zh: "去北京吗？", py: "Qù Běijīng ma?", vi: "Có đi Bắc Kinh không?" },
      { spk: "B", zh: "对。", py: "Duì.", vi: "Đúng vậy." },
      { spk: "A", zh: "你去邮局寄信吗？", py: "Nǐ qù yóujú jì xìn ma?", vi: "Bạn đi bưu điện gửi thư à?" },
      { spk: "B", zh: "不去，去银行取钱。", py: "Bú qù, qù yínháng qǔ qián.", vi: "Không đi, đi ngân hàng rút tiền." },
      { spk: "A", zh: "明天见！", py: "Míngtiān jiàn!", vi: "Ngày mai gặp lại!" },
      { spk: "B", zh: "明天见！", py: "Míngtiān jiàn!", vi: "Ngày mai gặp lại!" }
    ],
    grammar: [
      { title: "Câu liên động với 去 (đi đâu làm gì)", desc: "Chủ ngữ + 去 + Địa điểm + Động từ + Tân ngữ. VD: 我去银行取钱 (Tôi đi ngân hàng rút tiền)." },
      { title: "Hẹn gặp lại: Thời gian + 见", desc: "明天见 (Mai gặp), 后天见 (Ngày kia gặp), 下午见 (Chiều gặp)." }
    ]
  },
  {
    id: 4,
    titleZh: "你去哪儿",
    titlePy: "Nǐ qù nǎr",
    titleVi: "Bạn đi đâu đấy?",
    icon: "🗺️",
    color: "#2563EB",
    vocab: [
      { zh: "今天", py: "jīntiān", hv: "KIM THIÊN", vi: "hôm nay", tip: "今 (hiện tại) + 天 (trời/ngày) → ngày hôm nay.", ex: { zh: "今天星期几？", py: "Jīntiān xīngqī jǐ?", vi: "Hôm nay thứ mấy?" } },
      { zh: "天", py: "tiān", hv: "THIÊN", vi: "trời, ngày", tip: "Trên đầu chữ 大 (người lớn) có một nét ngang 一 là bầu 'trời'.", ex: { zh: "今天很热。", py: "Jīntiān hěn rè.", vi: "Hôm nay rất nóng." } },
      { zh: "昨天", py: "zuótiān", hv: "TẠC THIÊN", vi: "hôm qua", tip: "日 (ngày) + 乍 → ngày đã qua là 'hôm qua'.", ex: { zh: "昨天星期一。", py: "Zuótiān xīngqīyī.", vi: "Hôm qua là thứ Hai." } },
      { zh: "星期", py: "xīngqī", hv: "TINH KỲ", vi: "tuần lễ, thứ", tip: "星 (ngôi sao) + 期 (kỳ hạn) → ghép số 1–6 thành Thứ Hai đến Thứ Bảy!", ex: { zh: "今天星期二。", py: "Jīntiān xīngqī'èr.", vi: "Hôm nay là thứ Ba." } },
      { zh: "几", py: "jǐ", hv: "KỶ", vi: "mấy (hỏi số < 10)", tip: "Hình cái ghế nhỏ đơn giản → dùng hỏi số lượng ít ('mấy').", ex: { zh: "今天星期几？", py: "Jīntiān xīngqī jǐ?", vi: "Hôm nay thứ mấy?" } },
      { zh: "二", py: "èr", hv: "NHỊ", vi: "số 2", tip: "Hai nét ngang song song = số 2.", ex: { zh: "星期二", py: "Xīngqī'èr", vi: "Thứ Ba" } },
      { zh: "三", py: "sān", hv: "TAM", vi: "số 3", tip: "Ba nét ngang = số 3.", ex: { zh: "星期三", py: "Xīngqīsān", vi: "Thứ Tư" } },
      { zh: "四", py: "sì", hv: "TỨ", vi: "số 4", tip: "Hình cửa sổ chia ngăn = số 4.", ex: { zh: "星期四", py: "Xīngqīsì", vi: "Thứ Năm" } },
      { zh: "哪儿", py: "nǎr", hv: "NA NHI", vi: "đâu, ở đâu", tip: "哪 (nào - có bộ Khẩu để hỏi) + 儿 (uốn lưỡi Bắc Kinh) → 'ở đâu?'.", ex: { zh: "你去哪儿？", py: "Nǐ qù nǎr?", vi: "Bạn đi đâu đấy?" } },
      { zh: "那儿", py: "nàr", hv: "NA NHI", vi: "ở đó, chỗ kia", tip: "Không có bộ Khẩu (口), thanh 4 → chỉ nơi ở xa 'đằng kia'.", ex: { zh: "我去那儿。", py: "Wǒ qù nàr.", vi: "Tôi đi đến đó." } },
      { zh: "我", py: "wǒ", hv: "NGÃ", vi: "tôi, mình", tip: "Tay cầm binh khí (戈) tự bảo vệ → chính là 'tôi'.", ex: { zh: "我回学校。", py: "Wǒ huí xuéxiào.", vi: "Tôi về trường." } },
      { zh: "回", py: "huí", hv: "HỒI", vi: "trở về, quay lại", tip: "Hình vòng xoáy một ô vuông trong một ô vuông → quay 'về'.", ex: { zh: "我回家。", py: "Wǒ huí jiā.", vi: "Tôi về nhà." } },
      { zh: "学校", py: "xuéxiào", hv: "HỌC HIỆU", vi: "trường học", tip: "学 (học) + 校 (trường - bộ Mộc 木).", ex: { zh: "我回学校。", py: "Wǒ huí xuéxiào.", vi: "Tôi về trường học." } },
      { zh: "再见", py: "zàijiàn", hv: "TÁI KIẾN", vi: "tạm biệt", tip: "再 (lại lần nữa) + 见 (gặp) → hẹn gặp lại = 'tạm biệt'.", ex: { zh: "再见！", py: "Zàijiàn!", vi: "Tạm biệt!" } },
      { zh: "对不起", py: "duìbuqǐ", hv: "ĐỐI BẤT KHỞI", vi: "xin lỗi", tip: "Cụm cố định: 对 (đối mặt) + 不起 (không nổi) → 'xin lỗi'.", ex: { zh: "对不起！", py: "Duìbuqǐ!", vi: "Xin lỗi!" } },
      { zh: "没关系", py: "méi guānxi", hv: "MỘT QUAN HỆ", vi: "không có gì, không sao", tip: "没 (không có) + 关系 (quan hệ/vấn đề) → 'không sao đâu'.", ex: { zh: "没关系！", py: "Méi guānxi!", vi: "Không sao đâu!" } }
    ],
    dialogue: [
      { spk: "A", zh: "今天星期几？", py: "Jīntiān xīngqī jǐ?", vi: "Hôm nay là thứ mấy?" },
      { spk: "B", zh: "今天星期二。", py: "Jīntiān xīngqī'èr.", vi: "Hôm nay là thứ Ba." },
      { spk: "A", zh: "你去哪儿？", py: "Nǐ qù nǎr?", vi: "Bạn đi đâu đấy?" },
      { spk: "B", zh: "我去天安门，你去吗？", py: "Wǒ qù Tiān'ānmén, nǐ qù ma?", vi: "Tôi đi Thiên An Môn, bạn có đi không?" },
      { spk: "A", zh: "我不去，我回学校。", py: "Wǒ bú qù, wǒ huí xuéxiào.", vi: "Tôi không đi, tôi về trường." },
      { spk: "B", zh: "再见！", py: "Zàijiàn!", vi: "Tạm biệt!" },
      { spk: "A", zh: "再见！", py: "Zàijiàn!", vi: "Tạm biệt!" }
    ],
    grammar: [
      { title: "Cách nói các thứ trong tuần", desc: "星期一 (Thứ 2) → 星期六 (Thứ 7), riêng Chủ Nhật là 星期日 hoặc 星期天." },
      { title: "Phân biệt 哪儿 (nǎr) và 那儿 (nàr)", desc: "哪儿 (có bộ 口, thanh 3) = ở đâu? | 那儿 (không có 口, thanh 4) = ở kia." },
      { title: "Cặp câu lịch sự cơ bản", desc: "对不起 (Xin lỗi) ↔ 没关系 (Không sao đâu)." }
    ]
  },
  {
    id: 5,
    titleZh: "这是王老师",
    titlePy: "Zhè shì Wáng lǎoshī",
    titleVi: "Đây là thầy giáo Vương",
    icon: "👨‍🏫",
    color: "#7C3AED",
    vocab: [
      { zh: "这", py: "zhè", hv: "GIÁ", vi: "đây, này", tip: "文 (văn) trên bộ Sước (辶 đi) → đi ngay trước mắt là 'đây'.", ex: { zh: "这是王老师。", py: "Zhè shì Wáng lǎoshī.", vi: "Đây là thầy Vương." } },
      { zh: "是", py: "shì", hv: "THỊ", vi: "là", tip: "日 (mặt trời) + 正 (chính trực) → sự thật hiển nhiên 'là'.", ex: { zh: "这是我爸爸。", py: "Zhè shì wǒ bàba.", vi: "Đây là bố tôi." } },
      { zh: "老师", py: "lǎoshī", hv: "LÃO SƯ", vi: "thầy giáo, cô giáo", tip: "老 (lão/già dặn) + 师 (thầy) → người thầy đáng kính.", ex: { zh: "王老师好！", py: "Wáng lǎoshī hǎo!", vi: "Em chào thầy Vương ạ!" } },
      { zh: "您", py: "nín", hv: "NẪM", vi: "ngài, ông, bà, thầy, cô", tip: "你 (bạn) đặt trên 心 (trái tim) → gọi bằng cả trái tim = 'ngài' (kính trọng).", ex: { zh: "您好！", py: "Nín hǎo!", vi: "Chào ngài / Chào thầy ạ!" } },
      { zh: "请", py: "qǐng", hv: "THỈNH", vi: "mời, xin", tip: "讠 (lời nói) + 青 (xanh/trong) → lời nói lịch sự là 'mời'.", ex: { zh: "请进！请坐！", py: "Qǐng jìn! Qǐng zuò!", vi: "Mời vào! Mời ngồi!" } },
      { zh: "进", py: "jìn", hv: "TIẾN", vi: "vào, tiến vào", tip: "井 (giếng) + 辶 (bước đi) → bước vào trong.", ex: { zh: "请进！", py: "Qǐng jìn!", vi: "Mời vào!" } },
      { zh: "坐", py: "zuò", hv: "TỌA", vi: "ngồi", tip: "Hai người (人人) ngồi trên mặt đất (土) → 'ngồi'!", ex: { zh: "请坐！", py: "Qǐng zuò!", vi: "Mời ngồi!" } },
      { zh: "喝", py: "hē", hv: "HÁT", vi: "uống", tip: "Bộ Khẩu (口 miệng) mở ra để 'uống'.", ex: { zh: "请喝茶！", py: "Qǐng hē chá!", vi: "Mời uống trà!" } },
      { zh: "茶", py: "chá", hv: "TRÀ", vi: "trà, chè", tip: "艹 (cỏ cây) + 人 (người) + 木 (cây) → người hái lá cây làm 'trà'.", ex: { zh: "喝茶", py: "Hē chá", vi: "Uống trà" } },
      { zh: "谢谢", py: "xièxie", hv: "TẠ TẠ", vi: "cảm ơn", tip: "讠 (lời nói) + 射 → nói lời 'cảm ơn'.", ex: { zh: "谢谢您！", py: "Xièxie nín!", vi: "Cảm ơn thầy/ngài!" } },
      { zh: "不客气", py: "bú kèqi", hv: "BẤT KHÁCH KHÍ", vi: "đừng khách sáo, không có gì", tip: "Đáp lại câu 谢谢 (cảm ơn).", ex: { zh: "不客气！", py: "Bú kèqi!", vi: "Đừng khách sáo!" } },
      { zh: "工作", py: "gōngzuò", hv: "CÔNG TÁC", vi: "công việc, làm việc", tip: "工 (công) + 作 (làm) → 'công việc'.", ex: { zh: "工作忙吗？", py: "Gōngzuò máng ma?", vi: "Công việc có bận không?" } },
      { zh: "身体", py: "shēntǐ", hv: "THÂN THỂ", vi: "sức khỏe, thân thể", tip: "身 (thân mình) + 体 (thể chất - 亻+本).", ex: { zh: "您身体好吗？", py: "Nín shēntǐ hǎo ma?", vi: "Sức khỏe thầy/ngài có tốt không ạ?" } }
    ],
    dialogue: [
      { spk: "A", zh: "这是王老师，这是我爸爸。", py: "Zhè shì Wáng lǎoshī, zhè shì wǒ bàba.", vi: "Đây là thầy Vương, đây là bố tôi." },
      { spk: "B", zh: "王老师，您好！", py: "Wáng lǎoshī, nín hǎo!", vi: "Thầy Vương, chào thầy ạ!" },
      { spk: "C", zh: "您好！请进！请坐！请喝茶！", py: "Nín hǎo! Qǐng jìn! Qǐng zuò! Qǐng hē chá!", vi: "Chào anh! Mời vào! Mời ngồi! Mời uống trà!" },
      { spk: "B", zh: "谢谢！", py: "Xièxie!", vi: "Cảm ơn!" },
      { spk: "C", zh: "不客气！工作忙吗？", py: "Bú kèqi! Gōngzuò máng ma?", vi: "Đừng khách sáo! Công việc bận không?" },
      { spk: "B", zh: "不太忙。您身体好吗？", py: "Bú tài máng. Nín shēntǐ hǎo ma?", vi: "Không bận lắm. Sức khỏe thầy có tốt không?" },
      { spk: "C", zh: "很好！", py: "Hěn hǎo!", vi: "Rất tốt!" }
    ],
    grammar: [
      { title: "Câu giới thiệu với 这是...", desc: "这是 + Người/Vật. VD: 这是王老师 (Đây là thầy Vương)." },
      { title: "Cách gọi Họ + Chức danh", desc: "Họ đứng TRƯỚC chức danh: 王老师 (Thầy Vương), không nói 老师王." },
      { title: "Câu mời lịch sự với 请", desc: "请 + Động từ: 请进 (Mời vào), 请坐 (Mời ngồi), 请喝茶 (Mời uống trà)." }
    ]
  },
  {
    id: 6,
    titleZh: "我学习汉语",
    titlePy: "Wǒ xuéxí Hànyǔ",
    titleVi: "Tôi học tiếng Hán",
    icon: "🌏",
    color: "#059669",
    vocab: [
      { zh: "请问", py: "qǐngwèn", hv: "THỈNH VẤN", vi: "xin hỏi", tip: "请 (xin/mời) + 问 (hỏi - 门 cửa + 口 miệng thò vào hỏi).", ex: { zh: "请问，您贵姓？", py: "Qǐngwèn, nín guìxìng?", vi: "Xin hỏi quý danh (họ) của ngài?" } },
      { zh: "贵姓", py: "guìxìng", hv: "QUÝ TÍNH", vi: "quý danh, họ (kính ngữ)", tip: "贵 (quý) + 姓 (họ - 女 + 生) → hỏi họ một cách lịch sự.", ex: { zh: "请问，您贵姓？", py: "Qǐngwèn, nín guìxìng?", vi: "Xin hỏi ngài họ gì?" } },
      { zh: "姓", py: "xìng", hv: "TÍNH", vi: "họ", tip: "女 (mẹ) + 生 (sinh ra) → thời mẫu hệ con lấy theo 'họ' mẹ!", ex: { zh: "我姓张。", py: "Wǒ xìng Zhāng.", vi: "Tôi họ Trương." } },
      { zh: "叫", py: "jiào", hv: "KHIẾU", vi: "gọi là, tên là", tip: "口 (miệng) + 丩 → mở miệng 'gọi'.", ex: { zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" } },
      { zh: "名字", py: "míngzi", hv: "DANH TỰ", vi: "tên", tip: "名 (tên) + 字 (chữ) → 'tên gọi'.", ex: { zh: "我叫麦克。", py: "Wǒ jiào Màikè.", vi: "Tôi tên là Mike." } },
      { zh: "哪", py: "nǎ", hv: "NA", vi: "nào", tip: "Có bộ Khẩu (口) để hỏi: 哪国人 (người nước nào?).", ex: { zh: "你是哪国人？", py: "Nǐ shì nǎ guó rén?", vi: "Bạn là người nước nào?" } },
      { zh: "国", py: "guó", hv: "QUỐC", vi: "nước, quốc gia", tip: "Viên ngọc (玉) được bảo vệ trong biên giới (囗) → 'quốc gia'!", ex: { zh: "中国 / 越南", py: "Zhōngguó / Yuènán", vi: "Trung Quốc / Việt Nam" } },
      { zh: "中国", py: "Zhōngguó", hv: "TRUNG QUỐC", vi: "Trung Quốc", tip: "中 (ở giữa) + 国 (nước).", ex: { zh: "我是中国人。", py: "Wǒ shì Zhōngguó rén.", vi: "Tôi là người Trung Quốc." } },
      { zh: "美国", py: "Měiguó", hv: "MỸ QUỐC", vi: "nước Mỹ", tip: "美 (đẹp - 羊 con dê + 大 to) + 国 (nước).", ex: { zh: "我是美国人。", py: "Wǒ shì Měiguó rén.", vi: "Tôi là người Mỹ." } },
      { zh: "学习", py: "xuéxí", hv: "HỌC TẬP", vi: "học tập", tip: "学 (học) + 习 (luyện tập - như chim non vỗ cánh tập bay).", ex: { zh: "我学习汉语。", py: "Wǒ xuéxí Hànyǔ.", vi: "Tôi học tiếng Hán." } },
      { zh: "汉字", py: "Hànzì", hv: "HÁN TỰ", vi: "chữ Hán", tip: "汉 (Hán) + 字 (chữ - mái nhà 宀 che cho đứa trẻ 子).", ex: { zh: "汉字很难。", py: "Hànzì hěn nán.", vi: "Chữ Hán rất khó." } },
      { zh: "发音", py: "fāyīn", hv: "PHÁT ÂM", vi: "phát âm", tip: "发 (phát ra) + 音 (âm thanh).", ex: { zh: "发音不太难。", py: "Fāyīn bú tài nán.", vi: "Phát âm không khó lắm." } },
      { zh: "什么", py: "shénme", hv: "THẬP MA", vi: "cái gì", tip: "Từ để hỏi siêu thông dụng: 什么名字, 学习什么, 吃什么.", ex: { zh: "你学习什么？", py: "Nǐ xuéxí shénme?", vi: "Bạn học cái gì?" } },
      { zh: "书", py: "shū", hv: "THƯ", vi: "sách", tip: "Hình giống chồng sách xếp lên nhau có dấu kẹp trang.", ex: { zh: "这是汉语书。", py: "Zhè shì Hànyǔ shū.", vi: "Đây là sách tiếng Hán." } },
      { zh: "朋友", py: "péngyou", hv: "BẰNG HỮU", vi: "bạn bè", tip: "朋 = hai mặt trăng (月月) sánh vai nhau → 'bạn bè' thân thiết!", ex: { zh: "他是我朋友。", py: "Tā shì wǒ péngyou.", vi: "Anh ấy là bạn tôi." } }
    ],
    dialogue: [
      { spk: "A", zh: "请问，您贵姓？", py: "Qǐngwèn, nín guìxìng?", vi: "Xin hỏi ngài họ gì?" },
      { spk: "B", zh: "我姓张。", py: "Wǒ xìng Zhāng.", vi: "Tôi họ Trương." },
      { spk: "A", zh: "你叫什么名字？", py: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" },
      { spk: "B", zh: "我叫张东。你是哪国人？", py: "Wǒ jiào Zhāng Dōng. Nǐ shì nǎ guó rén?", vi: "Tôi tên là Trương Đông. Bạn là người nước nào?" },
      { spk: "A", zh: "我是美国人。我学习汉语。", py: "Wǒ shì Měiguó rén. Wǒ xuéxí Hànyǔ.", vi: "Tôi là người Mỹ. Tôi học tiếng Hán." },
      { spk: "B", zh: "汉语难吗？", py: "Hànyǔ nán ma?", vi: "Tiếng Hán có khó không?" },
      { spk: "A", zh: "发音不太难，汉字很难。", py: "Fāyīn bú tài nán, Hànzì hěn nán.", vi: "Phát âm không khó lắm, chữ Hán rất khó." }
    ],
    grammar: [
      { title: "Hỏi Họ & Tên", desc: "请问，您贵姓？→ 我姓... | 你叫什么名字？→ 我叫..." },
      { title: "Hỏi Quốc tịch", desc: "你是哪国人？→ 我是 + Tên nước + 人 (VD: 我是越南人 - Tôi là người Việt Nam)." },
      { title: "Câu hỏi với 什么 (cái gì)", desc: "Chủ ngữ + Động từ + 什么 + (Danh từ)? Không thêm 吗 ở cuối câu!" }
    ]
  },
  {
    id: 7,
    titleZh: "你吃什么",
    titlePy: "Nǐ chī shénme",
    titleVi: "Bạn ăn gì?",
    icon: "🍜",
    color: "#EA580C",
    vocab: [
      { zh: "中午", py: "zhōngwǔ", hv: "TRUNG NGỌ", vi: "buổi trưa", tip: "中 (giữa) + 午 (giờ Ngọ 12h) → 'buổi trưa'.", ex: { zh: "中午你去哪儿吃饭？", py: "Zhōngwǔ nǐ qù nǎr chīfàn?", vi: "Trưa nay bạn đi đâu ăn cơm?" } },
      { zh: "吃", py: "chī", hv: "NGẬT", vi: "ăn", tip: "Bộ Khẩu (口 miệng) + 乞 → dùng miệng để 'ăn'.", ex: { zh: "你吃什么？", py: "Nǐ chī shénme?", vi: "Bạn ăn gì?" } },
      { zh: "饭", py: "fàn", hv: "PHẠN", vi: "cơm, bữa ăn", tip: "Bộ Thực (饣 đồ ăn) + 反 → 'cơm'.", ex: { zh: "吃饭", py: "Chīfàn", vi: "Ăn cơm" } },
      { zh: "食堂", py: "shítáng", hv: "THỰC ĐƯỜNG", vi: "nhà ăn, căng-tin", tip: "食 (ăn) + 堂 (hội trường/nhà lớn) → 'nhà ăn'.", ex: { zh: "我去食堂。", py: "Wǒ qù shítáng.", vi: "Tôi đi nhà ăn." } },
      { zh: "馒头", py: "mántou", hv: "MÀN THẦU", vi: "bánh bao chay (màn thầu)", tip: "Bộ Thực (饣) chỉ món ăn quen thuộc của miền Bắc Trung Quốc.", ex: { zh: "我吃馒头。", py: "Wǒ chī mántou.", vi: "Tôi ăn bánh màn thầu." } },
      { zh: "米饭", py: "mǐfàn", hv: "MỄ PHẠN", vi: "cơm trắng", tip: "米 (hạt gạo, trông như bông lúa tỏa ra) + 饭 (cơm).", ex: { zh: "我吃米饭。", py: "Wǒ chī mǐfàn.", vi: "Tôi ăn cơm." } },
      { zh: "要", py: "yào", hv: "YẾU", vi: "muốn, cần", tip: "西 + 女 → muốn lấy, muốn gọi món.", ex: { zh: "你要几个？", py: "Nǐ yào jǐ gè?", vi: "Bạn muốn mấy cái?" } },
      { zh: "个", py: "gè", hv: "CÁ", vi: "cái, chiếc (lượng từ chung)", tip: "Lượng từ vạn năng nhất tiếng Trung: 一个, 两个...", ex: { zh: "我要一个。", py: "Wǒ yào yí gè.", vi: "Tôi muốn một cái." } },
      { zh: "碗", py: "wǎn", hv: "OẢN", vi: "bát, chén", tip: "Bộ Thạch (石 đá/gốm) → cái 'bát' làm bằng gốm sứ.", ex: { zh: "一碗鸡蛋汤", py: "Yì wǎn jīdàn tāng", vi: "Một bát canh trứng gà" } },
      { zh: "鸡蛋", py: "jīdàn", hv: "KÊ ĐẢN", vi: "trứng gà", tip: "鸡 (con gà) + 蛋 (quả trứng).", ex: { zh: "鸡蛋汤", py: "Jīdàn tāng", vi: "Canh trứng gà" } },
      { zh: "汤", py: "tāng", hv: "THANG", vi: "canh, súp", tip: "Bộ Ba chấm thủy (氵 nước) → món có nước là 'canh'.", ex: { zh: "我要一碗汤。", py: "Wǒ yào yì wǎn tāng.", vi: "Tôi muốn một bát canh." } },
      { zh: "啤酒", py: "píjiǔ", hv: "TỲ TỬU", vi: "bia", tip: "酒 (rượu - bộ 氵 nước + 酉 bình rượu) + 啤 (âm 'beer').", ex: { zh: "我喝啤酒。", py: "Wǒ hē píjiǔ.", vi: "Tôi uống bia." } },
      { zh: "这些", py: "zhèxiē", hv: "GIÁ TA", vi: "những cái này", tip: "这 (này) + 些 (một vài/những).", ex: { zh: "这些是什么？", py: "Zhèxiē shì shénme?", vi: "Những cái này là gì?" } },
      { zh: "饺子", py: "jiǎozi", hv: "GIẢO TỬ", vi: "sủi cảo, bánh chẻo", tip: "Bộ Thực (饣) + 交 → món bánh truyền thống Trung Quốc.", ex: { zh: "这是饺子。", py: "Zhè shì jiǎozi.", vi: "Đây là sủi cảo." } },
      { zh: "包子", py: "bāozi", hv: "BAO TỬ", vi: "bánh bao (có nhân)", tip: "包 (bọc lại) + 子 → vỏ bọc lấy nhân bên trong là 'bánh bao'.", ex: { zh: "那是包子。", py: "Nà shì bāozi.", vi: "Kia là bánh bao." } },
      { zh: "面条", py: "miàntiáo", hv: "DIỆN ĐIỀU", vi: "mì sợi", tip: "面 (bột mì) + 条 (sợi dài) → 'mì sợi'.", ex: { zh: "我吃面条。", py: "Wǒ chī miàntiáo.", vi: "Tôi ăn mì." } }
    ],
    dialogue: [
      { spk: "A", zh: "中午你去哪儿吃饭？", py: "Zhōngwǔ nǐ qù nǎr chīfàn?", vi: "Trưa nay bạn đi đâu ăn cơm?" },
      { spk: "B", zh: "我去食堂。", py: "Wǒ qù shítáng.", vi: "Tôi đi nhà ăn." },
      { spk: "A", zh: "你吃什么？", py: "Nǐ chī shénme?", vi: "Bạn ăn gì?" },
      { spk: "B", zh: "我吃馒头。", py: "Wǒ chī mántou.", vi: "Tôi ăn bánh màn thầu." },
      { spk: "A", zh: "你要几个？", py: "Nǐ yào jǐ gè?", vi: "Bạn muốn mấy cái?" },
      { spk: "B", zh: "一个。你吃吗？", py: "Yí gè. Nǐ chī ma?", vi: "Một cái. Bạn ăn không?" },
      { spk: "A", zh: "不吃，我吃米饭。你喝什么？", py: "Bù chī, wǒ chī mǐfàn. Nǐ hē shénme?", vi: "Không ăn, tôi ăn cơm. Bạn uống gì?" },
      { spk: "B", zh: "我要一碗鸡蛋汤。", py: "Wǒ yào yì wǎn jīdàn tāng.", vi: "Tôi muốn một bát canh trứng gà." }
    ],
    grammar: [
      { title: "Cấu trúc Số từ + Lượng từ + Danh từ", desc: "Tiếng Trung bắt buộc có lượng từ giữa số và danh từ: 一个馒头 (1 cái màn thầu), 一碗汤 (1 bát canh)." },
      { title: "Hỏi số lượng ít với 几", desc: "你要几个？(Bạn muốn mấy cái?), 你要几碗？(Bạn muốn mấy bát?)." }
    ]
  },
  {
    id: 8,
    titleZh: "苹果一斤多少钱",
    titlePy: "Píngguǒ yì jīn duōshao qián",
    titleVi: "Nửa cân táo bao nhiêu tiền?",
    icon: "🍎",
    color: "#DC2626",
    vocab: [
      { zh: "买", py: "mǎi", hv: "MÃI", vi: "mua", tip: "Đầu nhỏ (乛) trên chữ 头 → đi 'mua' đồ (còn 卖 'bán' có thêm dấu thập 十 ở trên).", ex: { zh: "你买什么？", py: "Nǐ mǎi shénme?", vi: "Bạn mua gì?" } },
      { zh: "水果", py: "shuǐguǒ", hv: "THỦY QUẢ", vi: "hoa quả, trái cây", tip: "水 (nước) + 果 (quả - cây 木 có quả 田 ở trên) → trái cây mọng nước.", ex: { zh: "我买水果。", py: "Wǒ mǎi shuǐguǒ.", vi: "Tôi mua hoa quả." } },
      { zh: "苹果", py: "píngguǒ", hv: "BÌNH QUẢ", vi: "quả táo", tip: "苹 (cỏ 艹 + 平) + 果 (quả) → quả táo (cũng là 'bình an').", ex: { zh: "苹果一斤多少钱？", py: "Píngguǒ yì jīn duōshao qián?", vi: "Táo nửa cân bao nhiêu tiền?" } },
      { zh: "斤", py: "jīn", hv: "CÂN", vi: "cân Trung Quốc (= 0,5 kg)", tip: "Lưu ý: 1 斤 (cân TQ) = 500g = nửa cân Việt Nam!", ex: { zh: "我要两斤苹果。", py: "Wǒ yào liǎng jīn píngguǒ.", vi: "Tôi muốn 2 cân (1kg) táo." } },
      { zh: "多少", py: "duōshao", hv: "ĐA THIỂU", vi: "bao nhiêu", tip: "多 (nhiều) + 少 (ít) → nhiều hay ít = 'bao nhiêu?'.", ex: { zh: "多少钱？", py: "Duōshao qián?", vi: "Bao nhiêu tiền?" } },
      { zh: "贵", py: "guì", hv: "QUÝ", vi: "đắt, quý", tip: "Dưới có bộ Bối (贝 vỏ sò = tiền thời xưa) → tốn nhiều tiền là 'đắt'.", ex: { zh: "太贵了！", py: "Tài guì le!", vi: "Đắt quá!" } },
      { zh: "块", py: "kuài", hv: "KHOÁI", vi: "đồng, tệ (khẩu ngữ)", tip: "Đơn vị tiền tệ nói hàng ngày (viết là 元 yuán): 三块 = 3 tệ.", ex: { zh: "三块一斤。", py: "Sān kuài yì jīn.", vi: "3 tệ một cân (0,5kg)." } },
      { zh: "毛", py: "máo", hv: "MAO", vi: "hào (1/10 tệ)", tip: "1 块 = 10 毛. VD: 两块五 (毛) = 2 tệ rưỡi.", ex: { zh: "两块五。", py: "Liǎng kuài wǔ.", vi: "2 tệ 5 hào." } },
      { zh: "吧", py: "ba", hv: "BA", vi: "nhé, đi (trợ từ thương lượng)", tip: "口 (miệng) + 巴 → đặt cuối câu để đề nghị, mặc cả nhẹ nhàng.", ex: { zh: "两块五吧。", py: "Liǎng kuài wǔ ba.", vi: "2 tệ rưỡi nhé." } },
      { zh: "两", py: "liǎng", hv: "LƯỠNG", vi: "hai (đi trước lượng từ)", tip: "Trước lượng từ luôn dùng 两 (không dùng 二): 两斤, 两个, 两块.", ex: { zh: "我要两斤。", py: "Wǒ yào liǎng jīn.", vi: "Tôi muốn 2 cân." } },
      { zh: "橘子", py: "júzi", hv: "QUẤT TỬ", vi: "quả quýt", tip: "Bộ Mộc (木 cây) → quả mọc trên cây là 'quýt'.", ex: { zh: "橘子怎么卖？", py: "Júzi zěnme mài?", vi: "Quýt bán thế nào?" } },
      { zh: "一共", py: "yígòng", hv: "NHẤT CỘNG", vi: "tổng cộng", tip: "一 (một) + 共 (cùng chung) → gom hết lại là 'tổng cộng'.", ex: { zh: "一共十六块。", py: "Yígòng shíliù kuài.", vi: "Tổng cộng 16 tệ." } },
      { zh: "给", py: "gěi", hv: "CẤP", vi: "đưa, cho", tip: "纟 (sợi tơ) + 合 → trao tặng, đưa cho ai đó.", ex: { zh: "给你钱。", py: "Gěi nǐ qián.", vi: "Đưa bạn tiền này." } },
      { zh: "找", py: "zhǎo", hv: "TRẢO", vi: "thối lại tiền thừa; tìm", tip: "扌 (bàn tay) + 戈 → đưa tay 'tìm' hoặc 'thối lại tiền'.", ex: { zh: "找您四块。", py: "Zhǎo nín sì kuài.", vi: "Thối lại ngài 4 tệ." } }
    ],
    dialogue: [
      { spk: "Khách", zh: "你买什么？— 我买水果。苹果一斤多少钱？", py: "Nǐ mǎi shénme? — Wǒ mǎi shuǐguǒ. Píngguǒ yì jīn duōshao qián?", vi: "Bạn mua gì? — Tôi mua hoa quả. Táo bao nhiêu tiền nửa cân?" },
      { spk: "Chủ", zh: "三块。", py: "Sān kuài.", vi: "Ba tệ." },
      { spk: "Khách", zh: "三块？太贵了！两块五吧。", py: "Sān kuài? Tài guì le! Liǎng kuài wǔ ba.", vi: "Ba tệ? Đắt quá! Hai tệ rưỡi nhé." },
      { spk: "Chủ", zh: "你要几斤？", py: "Nǐ yào jǐ jīn?", vi: "Bạn lấy mấy cân?" },
      { spk: "Khách", zh: "我买五斤。还要两斤橘子。一共多少钱？", py: "Wǒ mǎi wǔ jīn. Hái yào liǎng jīn júzi. Yígòng duōshao qián?", vi: "Tôi mua 5 cân. Còn lấy thêm 2 cân quýt. Tổng cộng bao nhiêu tiền?" },
      { spk: "Chủ", zh: "一共十六块五毛。您给十六块吧。", py: "Yígòng shíliù kuài wǔ máo. Nín gěi shíliù kuài ba.", vi: "Tổng cộng 16 tệ 5 hào. Ngài đưa 16 tệ thôi nhé." },
      { spk: "Khách", zh: "给你钱。", py: "Gěi nǐ qián.", vi: "Gửi bạn tiền." },
      { spk: "Chủ", zh: "这是二十块，找您四块。", py: "Zhè shì èrshí kuài, zhǎo nín sì kuài.", vi: "Đây là 20 tệ, thối lại ngài 4 tệ." }
    ],
    grammar: [
      { title: "Dùng 两 (liǎng) thay cho 二 (èr)", desc: "Trước lượng từ (个, 斤, 块, 碗...) luôn dùng 两: 两斤苹果, 两块五." },
      { title: "Mặc cả & Hỏi giá", desc: "Hỏi giá: [Đồ vật] + 一斤多少钱？ | Mặc cả: 太贵了，[giá] 吧！" },
      { title: "Động từ hai tân ngữ 给 và 找", desc: "给你钱 (Đưa bạn tiền), 找您四块 (Thối lại ngài 4 tệ)." }
    ]
  },
  {
    id: 9,
    titleZh: "我换人民币",
    titlePy: "Wǒ huàn rénmínbì",
    titleVi: "Tôi đổi tiền Nhân dân tệ",
    icon: "💴",
    color: "#15803D",
    vocab: [
      { zh: "下午", py: "xiàwǔ", hv: "HẠ NGỌ", vi: "buổi chiều", tip: "下 (sau) + 午 (trưa) → sau buổi trưa là 'buổi chiều'.", ex: { zh: "下午我去银行。", py: "Xiàwǔ wǒ qù yínháng.", vi: "Chiều nay tôi đi ngân hàng." } },
      { zh: "上午", py: "shàngwǔ", hv: "THƯỢNG NGỌ", vi: "buổi sáng", tip: "上 (trước) + 午 (trưa) → 'buổi sáng'.", ex: { zh: "上午我学习汉语。", py: "Shàngwǔ wǒ xuéxí Hànyǔ.", vi: "Buổi sáng tôi học tiếng Hán." } },
      { zh: "图书馆", py: "túshūguǎn", hv: "ĐỒ THƯ QUÁN", vi: "thư viện", tip: "图 (bản đồ/tranh) + 书 (sách) + 馆 (tòa nhà) → 'thư viện'.", ex: { zh: "我去图书馆。", py: "Wǒ qù túshūguǎn.", vi: "Tôi đi thư viện." } },
      { zh: "要", py: "yào", hv: "YẾU", vi: "muốn, cần", tip: "我要换钱 = Tôi muốn đổi tiền.", ex: { zh: "我要换钱。", py: "Wǒ yào huàn qián.", vi: "Tôi muốn đổi tiền." } },
      { zh: "换", py: "huàn", hv: "HOÁN", vi: "đổi, trao đổi", tip: "Bộ Tài gẩy (扌 tay) → dùng tay trao 'đổi'.", ex: { zh: "我换人民币。", py: "Wǒ huàn rénmínbì.", vi: "Tôi đổi Nhân dân tệ." } },
      { zh: "小姐", py: "xiǎojiě", hv: "TIỂU THƯ", vi: "cô, tiểu thư", tip: "小 (nhỏ) + 姐 (chị) → cách gọi lịch sự cô gái trẻ.", ex: { zh: "小姐，我换钱。", py: "Xiǎojiě, wǒ huàn qián.", vi: "Cô ơi, tôi đổi tiền." } },
      { zh: "营业员", py: "yíngyèyuán", hv: "DOANH NGHIỆP VIÊN", vi: "nhân viên giao dịch / bán hàng", tip: "营业 (kinh doanh) + 员 (nhân viên).", ex: { zh: "营业员很好。", py: "Yíngyèyuán hěn hǎo.", vi: "Nhân viên giao dịch rất tốt." } },
      { zh: "人民币", py: "rénmínbì", hv: "NHÂN DÂN TỆ", vi: "Nhân dân tệ (RMB)", tip: "人民 (nhân dân) + 币 (tiền tệ).", ex: { zh: "我换人民币。", py: "Wǒ huàn rénmínbì.", vi: "Tôi đổi Nhân dân tệ." } },
      { zh: "美元", py: "měiyuán", hv: "MỸ NGUYÊN", vi: "đô la Mỹ (USD)", tip: "美 (Mỹ) + 元 (đồng/đô).", ex: { zh: "我换五百美元。", py: "Wǒ huàn wǔbǎi měiyuán.", vi: "Tôi đổi 500 đô la Mỹ." } },
      { zh: "百", py: "bǎi", hv: "BÁCH", vi: "trăm (100)", tip: "一 (một) trên chữ 白 (trắng) → 100.", ex: { zh: "五百美元", py: "Wǔbǎi měiyuán", vi: "500 đô la Mỹ" } },
      { zh: "千", py: "qiān", hv: "THIÊN", vi: "nghìn (1.000)", tip: "Nét phẩy trên chữ 十 (mười) → 1.000.", ex: { zh: "两千块", py: "Liǎngqiān kuài", vi: "2.000 tệ" } },
      { zh: "万", py: "wàn", hv: "VẠN", vi: "vạn (10.000)", tip: "Đơn vị cực quan trọng trong tiếng Trung: 一万 = 10.000!", ex: { zh: "一万块钱", py: "Yíwàn kuài qián", vi: "10.000 tệ" } },
      { zh: "等", py: "děng", hv: "ĐẲNG", vi: "đợi, chờ", tip: "Trúc (竹) + 寺 (chùa) → đứng dưới bụi trúc ở chùa 'chờ đợi'.", ex: { zh: "请等一会儿。", py: "Qǐng děng yíhuìr.", vi: "Xin đợi một lát." } },
      { zh: "一会儿", py: "yíhuìr", hv: "NHẤT HỘI NHI", vi: "một lát, một chút", tip: "Đứng sau động từ: 等一会儿 (đợi một lát).", ex: { zh: "请等一会儿。", py: "Qǐng děng yíhuìr.", vi: "Xin chờ một lát." } },
      { zh: "先生", py: "xiānsheng", hv: "TIÊN SINH", vi: "ông, anh, ngài", tip: "先 (trước) + 生 (sinh) → cách gọi lịch sự nam giới.", ex: { zh: "先生，给你钱。", py: "Xiānsheng, gěi nǐ qián.", vi: "Thưa ông, gửi ông tiền." } },
      { zh: "数", py: "shǔ", hv: "SỔ", vi: "đếm", tip: "请数一数 (Xin hãy đếm lại xem).", ex: { zh: "请数一数。", py: "Qǐng shǔ yì shǔ.", vi: "Xin hãy đếm lại." } }
    ],
    dialogue: [
      { spk: "Mike", zh: "小姐，我换钱。", py: "Xiǎojiě, wǒ huàn qián.", vi: "Cô ơi, tôi muốn đổi tiền." },
      { spk: "NV", zh: "您换什么钱？", py: "Nín huàn shénme qián?", vi: "Ngài đổi tiền gì ạ?" },
      { spk: "Mike", zh: "我换人民币。", py: "Wǒ huàn rénmínbì.", vi: "Tôi đổi Nhân dân tệ." },
      { spk: "NV", zh: "换多少？", py: "Huàn duōshao?", vi: "Đổi bao nhiêu ạ?" },
      { spk: "Mike", zh: "五百美元。", py: "Wǔbǎi měiyuán.", vi: "500 đô la Mỹ." },
      { spk: "NV", zh: "请等一会儿。先生，给你钱，请数一数。", py: "Qǐng děng yíhuìr. Xiānsheng, gěi nǐ qián, qǐng shǔ yì shǔ.", vi: "Xin đợi một lát. Thưa ông, gửi ông tiền, xin hãy đếm lại." },
      { spk: "Mike", zh: "对了，谢谢！", py: "Duì le, xièxie!", vi: "Đúng rồi, cảm ơn!" }
    ],
    grammar: [
      { title: "Đơn vị số lớn: 百, 千, 万", desc: "Tiếng Trung đếm theo bậc 4 chữ số: 10.000 là 一万 (không nói 十千)." },
      { title: "Động từ + 一会儿 (một lát)", desc: "请等一会儿 (Xin đợi một lát), 看一会儿 (Xem một lát)." },
      { title: "Lặp lại động từ: 数一数", desc: "V + 一 + V diễn tả hành động nhẹ nhàng, nhanh chóng: 数一数 (đếm thử xem)." }
    ]
  },
  {
    id: 10,
    titleZh: "他住哪儿",
    titlePy: "Tā zhù nǎr",
    titleVi: "Ông ấy sống ở đâu?",
    icon: "🏠",
    color: "#0284C7",
    vocab: [
      { zh: "办公室", py: "bàngōngshì", hv: "BIỆN CÔNG THẤT", vi: "văn phòng", tip: "办公 (làm việc công) + 室 (phòng).", ex: { zh: "这是办公室。", py: "Zhè shì bàngōngshì.", vi: "Đây là văn phòng." } },
      { zh: "在", py: "zài", hv: "TẠI", vi: "ở, có mặt ở", tip: "Động từ chỉ vị trí: 他在办公室 (Ông ấy ở văn phòng).", ex: { zh: "李老师在吗？", py: "Lǐ lǎoshī zài ma?", vi: "Thầy Lý có ở đây không?" } },
      { zh: "家", py: "jiā", hv: "GIA", vi: "nhà, gia đình", tip: "Mái nhà (宀) bên dưới có con lợn (豕) → xưa có mái nhà và nuôi lợn là có 'nhà' ấm no!", ex: { zh: "他在家。", py: "Tā zài jiā.", vi: "Ông ấy ở nhà." } },
      { zh: "呢", py: "ne", hv: "NI", vi: "(trợ từ ngữ khí) đấy, cơ; còn... thì sao?", tip: "Đặt cuối câu khẳng định nhấn mạnh sự thật: 他在家呢 (Ông ấy ở nhà đấy).", ex: { zh: "他在家呢。", py: "Tā zài jiā ne.", vi: "Ông ấy đang ở nhà đấy." } },
      { zh: "住", py: "zhù", hv: "TRÚ", vi: "sống, cư trú, ở", tip: "亻 (người) + 主 (chủ) → nơi người làm chủ là chỗ 'ở'.", ex: { zh: "他住哪儿？", py: "Tā zhù nǎr?", vi: "Ông ấy sống ở đâu?" } },
      { zh: "楼", py: "lóu", hv: "LÂU", vi: "tòa nhà, tầng lầu", tip: "Bộ Mộc (木) + 米 + 女 → 'tòa nhà'.", ex: { zh: "他住十八楼。", py: "Tā zhù shíbā lóu.", vi: "Ông ấy sống ở tòa nhà số 18." } },
      { zh: "门", py: "mén", hv: "MÔN", vi: "cửa, cổng", tip: "Hình dáng y hệt hai cánh 'cửa' mở ra!", ex: { zh: "一门", py: "Yī mén", vi: "Cổng số 1" } },
      { zh: "房间", py: "fángjiān", hv: "PHÒNG GIAN", vi: "căn phòng", tip: "房 (nhà/phòng) + 间 (khoảng không trong cửa 门 có mặt trời 日).", ex: { zh: "房间号", py: "Fángjiān hào", vi: "Số phòng" } },
      { zh: "号", py: "hào", hv: "HÀO / HIỆU", vi: "số (nhà, phòng, điện thoại)", tip: "口 (miệng) gọi số hiệu.", ex: { zh: "六零一号", py: "Liù líng yāo hào", vi: "Số 601" } },
      { zh: "知道", py: "zhīdao", hv: "TRI ĐẠO", vi: "biết", tip: "知 (biết - mũi tên 矢 + miệng 口 nói nhanh trúng đích) + 道 (đạo lý).", ex: { zh: "我不知道。", py: "Wǒ bù zhīdao.", vi: "Tôi không biết." } },
      { zh: "电话", py: "diànhuà", hv: "ĐIỆN THOẠI", vi: "điện thoại", tip: "电 (điện) + 话 (lời nói) → lời nói truyền qua điện = 'điện thoại'.", ex: { zh: "你的电话号码是多少？", py: "Nǐ de diànhuà hàomǎ shì duōshao?", vi: "Số điện thoại của bạn là bao nhiêu?" } },
      { zh: "号码", py: "hàomǎ", hv: "HÀO MÃ", vi: "số, mã số", tip: "号 (số hiệu) + 码 (mã số).", ex: { zh: "手机号码", py: "Shǒujī hàomǎ", vi: "Số điện thoại di động" } },
      { zh: "零", py: "líng", hv: "LINH", vi: "số 0", tip: "Bộ Vũ (雨 mưa) + 令 → giọt mưa nhỏ như số 0.", ex: { zh: "六零一", py: "Liù líng yāo", vi: "6-0-1" } },
      { zh: "手机", py: "shǒujī", hv: "THỦ CƠ", vi: "điện thoại di động", tip: "手 (tay) + 机 (máy) → chiếc máy cầm tay = 'điện thoại di động'!", ex: { zh: "我没有手机。", py: "Wǒ méiyǒu shǒujī.", vi: "Tôi không có điện thoại di động." } }
    ],
    dialogue: [
      { spk: "A", zh: "请问，这是办公室吗？", py: "Qǐngwèn, zhè shì bàngōngshì ma?", vi: "Xin hỏi, đây có phải là văn phòng không?" },
      { spk: "B", zh: "是。你找谁？", py: "Shì. Nǐ zhǎo shéi?", vi: "Đúng rồi. Bạn tìm ai?" },
      { spk: "A", zh: "王老师在吗？我是他的学生。", py: "Wáng lǎoshī zài ma? Wǒ shì tā de xuésheng.", vi: "Thầy Vương có ở đây không? Em là học sinh của thầy." },
      { spk: "B", zh: "他不在，他在家呢。", py: "Tā bú zài, tā zài jiā ne.", vi: "Thầy không ở đây, thầy đang ở nhà đấy." },
      { spk: "A", zh: "他住哪儿？", py: "Tā zhù nǎr?", vi: "Thầy sống ở đâu ạ?" },
      { spk: "B", zh: "他住十八楼一门，房间号是六零一。", py: "Tā zhù shíbā lóu yī mén, fángjiān hào shì liù líng yāo.", vi: "Thầy ở tòa nhà 18, cổng 1, số phòng là 601." },
      { spk: "A", zh: "您知道他的电话号码吗？", py: "Nín zhīdao tā de diànhuà hàomǎ ma?", vi: "Cô có biết số điện thoại của thầy không?" },
      { spk: "B", zh: "知道，六二九三一零七四。", py: "Zhīdao, liù èr jiǔ sān yāo líng qī sì.", vi: "Biết, 62931074." }
    ],
    grammar: [
      { title: "Cách đọc số phòng & số điện thoại", desc: "Đọc từng chữ số một. Riêng số 1 (一) trong số hiệu/số điện thoại đọc là 'yāo' để không nhầm với 7 (qī)!" },
      { title: "Thứ tự địa chỉ trong tiếng Trung", desc: "Đi từ LỚN đến NHỎ (ngược tiếng Việt): Tòa nhà (十八楼) → Cổng (一门) → Số phòng (六零一号)." }
    ]
  },
  {
    id: 11,
    titleZh: "我们都是留学生",
    titlePy: "Wǒmen dōu shì liúxuéshēng",
    titleVi: "Chúng tôi đều là lưu học sinh",
    icon: "🎓",
    color: "#9333EA",
    vocab: [
      { zh: "秘书", py: "mìshū", hv: "BÍ THƯ", vi: "thư ký", tip: "秘 (bí mật) + 书 (sách/giấy tờ) → người giữ giấy tờ = 'thư ký'.", ex: { zh: "她是王秘书。", py: "Tā shì Wáng mìshū.", vi: "Cô ấy là thư ký Vương." } },
      { zh: "先", py: "xiān", hv: "TIÊN", vi: "trước, trước tiên", tip: "先介绍一下儿 = Giới thiệu trước một chút.", ex: { zh: "我先介绍一下儿。", py: "Wǒ xiān jièshào yíxiàr.", vi: "Để tôi giới thiệu trước một chút." } },
      { zh: "介绍", py: "jièshào", hv: "GIỚI THIỆU", vi: "giới thiệu", tip: "介 (ở giữa làm cầu nối) + 绍 (tiếp nối) → 'giới thiệu'.", ex: { zh: "我介绍一下儿。", py: "Wǒ jièshào yíxiàr.", vi: "Tôi xin giới thiệu một chút." } },
      { zh: "一下儿", py: "yíxiàr", hv: "NHẤT HẠ NHI", vi: "một chút, một tí (hành động nhanh)", tip: "Dùng sau động từ để làm giọng điệu nhẹ nhàng, lịch sự.", ex: { zh: "看一下儿", py: "Kàn yíxiàr", vi: "Xem một chút" } },
      { zh: "位", py: "wèi", hv: "VỊ", vi: "vị (lượng từ kính trọng cho người)", tip: "亻 (người) + 立 (đứng) → lượng từ lịch sự: 这位老师.", ex: { zh: "这位是王教授。", py: "Zhè wèi shì Wáng jiàoshòu.", vi: "Vị này là giáo sư Vương." } },
      { zh: "教授", py: "jiàoshòu", hv: "GIÁO THỤ", vi: "giáo sư", tip: "教 (dạy) + 授 (truyền thụ) → 'giáo sư'.", ex: { zh: "这是张教授。", py: "Zhè shì Zhāng jiàoshòu.", vi: "Đây là giáo sư Trương." } },
      { zh: "校长", py: "xiàozhǎng", hv: "HIỆU TRƯỞNG", vi: "hiệu trưởng", tip: "校 (trường học) + 长 (người đứng đầu) → 'hiệu trưởng'.", ex: { zh: "马校长好！", py: "Mǎ xiàozhǎng hǎo!", vi: "Chào hiệu trưởng Mã!" } },
      { zh: "班长", py: "bānzhǎng", hv: "BAN TRƯỞNG", vi: "lớp trưởng", tip: "班 (lớp học) + 长 (người đứng đầu) → người đứng đầu lớp là 'lớp trưởng'.", ex: { zh: "他是我们的班长。", py: "Tā shì wǒmen de bānzhǎng.", vi: "Anh ấy là lớp trưởng của chúng tôi." } },
      { zh: "欢迎", py: "huānyíng", hv: "HOAN NGHÊNH", vi: "hoan nghênh, chào mừng", tip: "欢 (vui vẻ) + 迎 (đón tiếp) → 'chào mừng'.", ex: { zh: "欢迎您！", py: "Huānyíng nín!", vi: "Chào mừng ngài!" } },
      { zh: "留学生", py: "liúxuéshēng", hv: "LƯU HỌC SINH", vi: "lưu học sinh, du học sinh", tip: "留 (ở lại) + 学生 (học sinh) → 'du học sinh'.", ex: { zh: "我们都是留学生。", py: "Wǒmen dōu shì liúxuéshēng.", vi: "Chúng tôi đều là lưu học sinh." } },
      { zh: "留学", py: "liúxué", hv: "LƯU HỌC", vi: "du học", tip: "留 (ở lại nước ngoài) + 学 (học tập) → đi 'du học'.", ex: { zh: "我去中国留学。", py: "Wǒ qù Zhōngguó liúxué.", vi: "Tôi đi Trung Quốc du học." } },
      { zh: "也", py: "yě", hv: "DÃ", vi: "cũng", tip: "Phó từ đứng TRƯỚC động từ: 我也是 (Tôi cũng là...).", ex: { zh: "他也是留学生。", py: "Tā yě shì liúxuéshēng.", vi: "Anh ấy cũng là lưu học sinh." } },
      { zh: "都", py: "dōu", hv: "ĐÔ", vi: "đều", tip: "Đứng trước động từ: 我们都是 (Chúng tôi đều là...).", ex: { zh: "他们都是学生。", py: "Tāmen dōu shì xuésheng.", vi: "Họ đều là học sinh." } },
      { zh: "我们", py: "wǒmen", hv: "NGÃ MÔN", vi: "chúng tôi, chúng ta", tip: "Thêm 们 (men) sau đại từ để thành số nhiều: 我们, 你们, 他们.", ex: { zh: "我们都是好朋友。", py: "Wǒmen dōu shì hǎo péngyou.", vi: "Chúng tôi đều là bạn tốt." } },
      { zh: "你们", py: "nǐmen", hv: "NHĨ MÔN", vi: "các bạn", tip: "你 (bạn) + 们 (số nhiều) → 'các bạn'.", ex: { zh: "你们都是留学生吗？", py: "Nǐmen dōu shì liúxuéshēng ma?", vi: "Các bạn đều là lưu học sinh à?" } },
      { zh: "他们", py: "tāmen", hv: "THA MÔN", vi: "họ, bọn họ", tip: "他 (anh ấy) + 们 (số nhiều) → 'họ / bọn họ'.", ex: { zh: "他们都是中国人。", py: "Tāmen dōu shì Zhōngguórén.", vi: "Họ đều là người Trung Quốc." } },
      { zh: "和", py: "hé", hv: "HÒA", vi: "và, cùng", tip: "禾 (cây lúa) + 口 (miệng) → có lúa ăn cùng nhau là 'hòa hợp / và'.", ex: { zh: "我和玛丽都是留学生。", py: "Wǒ hé Mǎlì dōu shì liúxuéshēng.", vi: "Tôi và Mary đều là lưu học sinh." } },
      { zh: "俩", py: "liǎ", hv: "LƯỠNG", vi: "hai, hai người (chỉ người)", tip: "亻 (người) + 两 (hai) → gộp nghĩa 'hai người' (không cần thêm lượng từ 个).", ex: { zh: "我们俩都是学生。", py: "Wǒmen liǎ dōu shì xuésheng.", vi: "Hai chúng tôi đều là học sinh." } },
      { zh: "学生", py: "xuésheng", hv: "HỌC SINH", vi: "học sinh, sinh viên", tip: "学 (học) + 生 (người/sống) → 'học sinh / sinh viên'.", ex: { zh: "他们俩都是学生。", py: "Tāmen liǎ dōu shì xuésheng.", vi: "Hai người họ đều là học sinh." } },
      { zh: "没什么", py: "méi shénme", hv: "MỘT THẬM MA", vi: "không có gì", tip: "没 (không có) + 什么 (cái gì) → đáp lại lời cảm ơn/xin lỗi: 'không có gì đâu'.", ex: { zh: "没什么，不客气。", py: "Méi shénme, bú kèqi.", vi: "Không có gì, đừng khách sáo." } },
      { zh: "认识", py: "rènshi", hv: "NHẬN THỨC", vi: "quen biết", tip: "认 (nhận ra) + 识 (biết) → 认识你很高兴!", ex: { zh: "认识你很高兴。", py: "Rènshi nǐ hěn gāoxìng.", vi: "Rất vui được quen biết bạn." } },
      { zh: "高兴", py: "gāoxìng", hv: "CAO HỨNG", vi: "vui vẻ, vui mừng", tip: "高 (cao) + 兴 (hứng khởi) → 'vui mừng'.", ex: { zh: "我很高兴。", py: "Wǒ hěn gāoxìng.", vi: "Tôi rất vui." } },
      { zh: "罗兰", py: "Luólán", hv: "LA LAN", vi: "Roland (tên riêng)", tip: "Tên phiên âm tiếng Trung của nhân vật Roland trong giáo trình.", ex: { zh: "罗兰也是留学生。", py: "Luólán yě shì liúxuéshēng.", vi: "Roland cũng là lưu học sinh." } },
      { zh: "田芳", py: "Tián Fāng", hv: "ĐIỀN PHƯƠNG", vi: "Điền Phương (tên riêng)", tip: "Họ 田 (Điền - ruộng) + tên 芳 (Phương - hoa cỏ thơm ngát).", ex: { zh: "田芳是我的好朋友。", py: "Tián Fāng shì wǒ de hǎo péngyou.", vi: "Điền Phương là bạn tốt của tôi." } },
      { zh: "爱德华", py: "Àidéhuá", hv: "ÁI ĐỨC HOA", vi: "Edward / Ái Đức Hoa (tên riêng)", tip: "爱 (yêu) + 德 (đức) + 华 (hoa) → tên phiên âm của Edward.", ex: { zh: "爱德华是加拿大留学生。", py: "Àidéhuá shì Jiānádà liúxuéshēng.", vi: "Edward là lưu học sinh Canada." } }
    ],
    dialogue: [
      { spk: "A", zh: "我先介绍一下儿，这位是王教授。", py: "Wǒ xiān jièshào yíxiàr, zhè wèi shì Wáng jiàoshòu.", vi: "Tôi xin giới thiệu trước một chút, vị này là giáo sư Vương." },
      { spk: "B", zh: "王教授，您好！欢迎您！", py: "Wáng jiàoshòu, nín hǎo! Huānyíng nín!", vi: "Giáo sư Vương, chào ngài! Chào mừng ngài!" },
      { spk: "C", zh: "谢谢！认识您很高兴。", py: "Xièxie! Rènshi nín hěn gāoxìng.", vi: "Cảm ơn! Rất vui được quen biết ngài." },
      { spk: "A", zh: "你是留学生吗？", py: "Nǐ shì liúxuéshēng ma?", vi: "Bạn là lưu học sinh à?" },
      { spk: "D", zh: "是。他也是留学生，我们都是留学生。", py: "Shì. Tā yě shì liúxuéshēng, wǒmen dōu shì liúxuéshēng.", vi: "Đúng vậy. Anh ấy cũng là lưu học sinh, chúng tôi đều là lưu học sinh." }
    ],
    grammar: [
      { title: "Thứ tự phó từ 也 (cũng) và 都 (đều)", desc: "Khi dùng chung trong 1 câu, 也 luôn đứng TRƯỚC 都: 我们也都是留学生 (Chúng tôi cũng đều là lưu học sinh)." },
      { title: "Lượng từ kính trọng 位 (wèi)", desc: "Dùng 这位 (vị này) thay cho 这个 khi giới thiệu thầy cô, khách quý." }
    ]
  },
  {
    id: 12,
    titleZh: "你在哪儿学习汉语",
    titlePy: "Nǐ zài nǎr xuéxí Hànyǔ",
    titleVi: "Bạn học tiếng Hán ở đâu?",
    icon: "🏫",
    color: "#0891B2",
    vocab: [
      { zh: "语言", py: "yǔyán", hv: "NGỮ NGÔN", vi: "ngôn ngữ", tip: "语 (ngữ) + 言 (lời nói) → 北京语言大学 (ĐH Ngôn ngữ Bắc Kinh).", ex: { zh: "北京语言大学", py: "Běijīng Yǔyán Dàxué", vi: "Đại học Ngôn ngữ Bắc Kinh" } },
      { zh: "大学", py: "dàxué", hv: "ĐẠI HỌC", vi: "đại học", tip: "大 (lớn) + 学 (học) → 'đại học'.", ex: { zh: "我在大学学习。", py: "Wǒ zài dàxué xuéxí.", vi: "Tôi học ở trường đại học." } },
      { zh: "怎么样", py: "zěnmeyàng", hv: "CHẨM MA DẠNG", vi: "như thế nào, ra sao", tip: "Dùng hỏi cảm nhận, nhận xét về người hoặc vật.", ex: { zh: "你们的老师怎么样？", py: "Nǐmen de lǎoshī zěnmeyàng?", vi: "Thầy giáo của các bạn thế nào?" } },
      { zh: "觉得", py: "juéde", hv: "GIÁC ĐẮC", vi: "cảm thấy, thấy rằng", tip: "觉 (cảm giác) + 得 (được) → 'cảm thấy'.", ex: { zh: "我觉得汉语不太难。", py: "Wǒ juéde Hànyǔ bú tài nán.", vi: "Tôi thấy tiếng Hán không khó lắm." } },
      { zh: "语法", py: "yǔfǎ", hv: "NGỮ PHÁP", vi: "ngữ pháp", tip: "语 (ngôn ngữ) + 法 (phép tắc) → 'ngữ pháp'.", ex: { zh: "语法不太难。", py: "Yǔfǎ bú tài nán.", vi: "Ngữ pháp không khó lắm." } },
      { zh: "听", py: "tīng", hv: "THÍNH", vi: "nghe", tip: "口 (miệng) + 斤 → chăm chú 'nghe'.", ex: { zh: "听和说比较容易。", py: "Tīng hé shuō bǐjiào róngyì.", vi: "Nghe và nói tương đối dễ." } },
      { zh: "说", py: "shuō", hv: "THUYẾT", vi: "nói", tip: "Bộ Ngôn (讠 lời nói) + 兑 → 'nói'.", ex: { zh: "我说汉语。", py: "Wǒ shuō Hànyǔ.", vi: "Tôi nói tiếng Hán." } },
      { zh: "比较", py: "bǐjiào", hv: "TỶ GIÁO", vi: "tương đối, khá", tip: "比 (so sánh) + 较 (so bì) → 'tương đối'.", ex: { zh: "比较容易。", py: "Bǐjiào róngyì.", vi: "Tương đối dễ." } },
      { zh: "容易", py: "róngyì", hv: "DUNG DỊ", vi: "dễ, dễ dàng", tip: "Ngược nghĩa với 难 (khó).", ex: { zh: "听比较容易。", py: "Tīng bǐjiào róngyì.", vi: "Nghe tương đối dễ." } },
      { zh: "读", py: "dú", hv: "ĐỘC", vi: "đọc", tip: "Bộ Ngôn (讠) + 卖 → mở miệng 'đọc' thành tiếng.", ex: { zh: "读和写很难。", py: "Dú hé xiě hěn nán.", vi: "Đọc và viết rất khó." } },
      { zh: "写", py: "xiě", hv: "TẢ", vi: "viết", tip: "Mái che (冖) + 与 → ngồi dưới mái nhà 'viết' chữ.", ex: { zh: "我写汉字。", py: "Wǒ xiě Hànzì.", vi: "Tôi viết chữ Hán." } },
      { zh: "但是", py: "dànshì", hv: "ĐÃN THỊ", vi: "nhưng, nhưng mà", tip: "Liên từ chuyển ý cực phổ biến.", ex: { zh: "听很容易，但是写很难。", py: "Tīng hěn róngyì, dànshì xiě hěn nán.", vi: "Nghe rất dễ, nhưng viết rất khó." } },
      { zh: "新", py: "xīn", hv: "TÂN", vi: "mới", tip: "立 + 木 + 斤 (cái rìu) → chặt cây làm đồ 'mới'.", ex: { zh: "新同学", py: "Xīn tóngxué", vi: "Bạn học mới" } },
      { zh: "同学", py: "tóngxué", hv: "ĐỒNG HỌC", vi: "bạn học", tip: "同 (cùng) + 学 (học) → người học chung lớp.", ex: { zh: "她是我的新同学。", py: "Tā shì wǒ de xīn tóngxué.", vi: "Cô ấy là bạn học mới của tôi." } },
      { zh: "同屋", py: "tóngwū", hv: "ĐỒNG ỐC", vi: "bạn cùng phòng", tip: "同 (cùng) + 屋 (phòng/nhà) → 'bạn cùng phòng'.", ex: { zh: "她是我的同屋。", py: "Tā shì wǒ de tóngwū.", vi: "Cô ấy là bạn cùng phòng của tôi." } }
    ],
    dialogue: [
      { spk: "A", zh: "你在哪儿学习汉语？", py: "Nǐ zài nǎr xuéxí Hànyǔ?", vi: "Bạn học tiếng Hán ở đâu?" },
      { spk: "B", zh: "在北京语言大学。", py: "Zài Běijīng Yǔyán Dàxué.", vi: "Ở Đại học Ngôn ngữ Bắc Kinh." },
      { spk: "A", zh: "你们的老师怎么样？", py: "Nǐmen de lǎoshī zěnmeyàng?", vi: "Thầy cô của các bạn thế nào?" },
      { spk: "B", zh: "很好！", py: "Hěn hǎo!", vi: "Rất tốt!" },
      { spk: "A", zh: "你觉得学习汉语难吗？", py: "Nǐ juéde xuéxí Hànyǔ nán ma?", vi: "Bạn cảm thấy học tiếng Hán có khó không?" },
      { spk: "B", zh: "我觉得语法不太难。听和说比较容易，但是读和写很难。", py: "Wǒ juéde yǔfǎ bú tài nán. Tīng hé shuō bǐjiào róngyì, dànshì dú hé xiě hěn nán.", vi: "Tôi thấy ngữ pháp không khó lắm. Nghe và nói khá dễ, nhưng đọc và viết rất khó." }
    ],
    grammar: [
      { title: "Làm gì ở đâu: 在 + Địa điểm + Động từ", desc: "Địa điểm luôn đứng TRƯỚC động từ! VD: 我在北京学习汉语 (Tôi học tiếng Hán ở Bắc Kinh)." },
      { title: "Trợ từ kết cấu 的 (của)", desc: "Định ngữ + 的 + Danh từ: 我的老师 (thầy của tôi), 新的同学 (bạn học mới)." }
    ]
  },
  {
    id: 13,
    titleZh: "这是不是中药",
    titlePy: "Zhè shì bu shì zhōngyào",
    titleVi: "Đây có phải là thuốc Đông y không?",
    icon: "🧳",
    color: "#B45309",
    vocab: [
      { zh: "没有", py: "méiyǒu", hv: "MỘT HỮU", vi: "không có", tip: "Phủ định của 有 (có) LUÔN là 没有 (tuyệt đối không nói 不有!).", ex: { zh: "我没有箱子。", py: "Wǒ méiyǒu xiāngzi.", vi: "Tôi không có va-li." } },
      { zh: "箱子", py: "xiāngzi", hv: "TƯƠNG TỬ", vi: "va-li, hòm, rương", tip: "Bộ Trúc (竹) + 相 → xưa đan bằng tre làm 'hòm/va-li'.", ex: { zh: "这个箱子很重。", py: "Zhège xiāngzi hěn zhòng.", vi: "Cái va-li này rất nặng." } },
      { zh: "有", py: "yǒu", hv: "HỮU", vi: "có", tip: "Bàn tay cầm miếng thịt (月) → 'có' của ăn của để!", ex: { zh: "你有没有词典？", py: "Nǐ yǒu méiyǒu cídiǎn?", vi: "Bạn có từ điển không?" } },
      { zh: "这儿", py: "zhèr", hv: "GIÁ NHI", vi: "ở đây, chỗ này", tip: "这 (này) + 儿 → đối lập với 那儿 (ở kia).", ex: { zh: "这儿有一个箱子。", py: "Zhèr yǒu yí gè xiāngzi.", vi: "Ở đây có một cái va-li." } },
      { zh: "重", py: "zhòng", hv: "TRỌNG", vi: "nặng", tip: "Nhiều lớp đè lên nhau (千 + 里) → rất 'nặng'.", ex: { zh: "那个箱子很重。", py: "Nàge xiāngzi hěn zhòng.", vi: "Cái va-li kia rất nặng." } },
      { zh: "轻", py: "qīng", hv: "KHINH", vi: "nhẹ", tip: "Bộ Xa (车 xe) → xe chạy bon bon rất 'nhẹ'.", ex: { zh: "这个很轻。", py: "Zhège hěn qīng.", vi: "Cái này rất nhẹ." } },
      { zh: "黑", py: "hēi", hv: "HẮC", vi: "màu đen", tip: "Lửa (灬) đốt lên ống khói làm muội bám 'đen' kịt.", ex: { zh: "黑的箱子很重。", py: "Hēi de xiāngzi hěn zhòng.", vi: "Va-li màu đen rất nặng." } },
      { zh: "红", py: "hóng", hv: "HỒNG", vi: "màu đỏ", tip: "纟 (tơ lụa) + 工 → lụa nhuộm 'đỏ'.", ex: { zh: "红的比较轻。", py: "Hóng de bǐjiào qīng.", vi: "Cái màu đỏ nhẹ hơn." } },
      { zh: "旧", py: "jiù", hv: "CỰU", vi: "cũ", tip: "丨 + 日 (qua nhiều ngày tháng) → đồ vật trở nên 'cũ' (trái nghĩa với 新 mới).", ex: { zh: "这是一本旧书。", py: "Zhè shì yì běn jiù shū.", vi: "Đây là một quyển sách cũ." } },
      { zh: "药", py: "yào", hv: "DƯỢC", vi: "thuốc", tip: "Bộ Thảo (艹 cây cỏ) + 约 → thảo dược làm 'thuốc' (吃药: uống thuốc).", ex: { zh: "我爸爸给我买药。", py: "Wǒ bàba gěi wǒ mǎi yào.", vi: "Bố tôi mua thuốc cho tôi." } },
      { zh: "中药", py: "zhōngyào", hv: "TRUNG DƯỢC", vi: "thuốc Đông y (thuốc Bắc)", tip: "中 (Trung Hoa) + 药 (thuốc - bộ Thảo 艹 thảo mộc).", ex: { zh: "这是不是中药？", py: "Zhè shì bu shì zhōngyào?", vi: "Đây có phải thuốc Đông y không?" } },
      { zh: "西药", py: "xīyào", hv: "TÂY DƯỢC", vi: "thuốc Tây", tip: "西 (phương Tây) + 药 (thuốc).", ex: { zh: "这不是中药，是西药。", py: "Zhè bú shì zhōngyào, shì xīyào.", vi: "Đây không phải thuốc Bắc, là thuốc Tây." } },
      { zh: "茶叶", py: "cháyè", hv: "TRÀ DIỆP", vi: "lá trà, chè khô", tip: "茶 (trà) + 叶 (lá - 口 + 十).", ex: { zh: "这不是药，是茶叶。", py: "Zhè bú shì yào, shì cháyè.", vi: "Đây không phải thuốc, là lá trà." } },
      { zh: "里", py: "lǐ", hv: "LÝ", vi: "trong, bên trong", tip: "田 (ruộng) + 土 (đất) → ở 'bên trong' làng xóm, trong hộp/trường.", ex: { zh: "学校里有很多学生。", py: "Xuéxiào lǐ yǒu hěn duō xuésheng.", vi: "Trong trường có rất nhiều học sinh." } },
      { zh: "日用品", py: "rìyòngpǐn", hv: "NHẬT DỤNG PHẨM", vi: "đồ dùng hàng ngày", tip: "日 (ngày) + 用 (dùng) + 品 (sản phẩm).", ex: { zh: "箱子里有很多日用品。", py: "Xiāngzi lǐ yǒu hěn duō rìyòngpǐn.", vi: "Trong va-li có rất nhiều đồ dùng hàng ngày." } },
      { zh: "件", py: "jiàn", hv: "KIỆN", vi: "chiếc, bộ (lượng từ của quần áo)", tip: "亻 (người) + 牛 → lượng từ chuyên đi với quần áo, sự việc: 一件衣服.", ex: { zh: "两件衣服", py: "Liǎng jiàn yīfu", vi: "Hai bộ quần áo" } },
      { zh: "衣服", py: "yīfu", hv: "Y PHỤC", vi: "quần áo", tip: "衣 (áo) + 服 (trang phục).", ex: { zh: "妈妈给我买三件新衣服。", py: "Māma gěi wǒ mǎi sān jiàn xīn yīfu.", vi: "Mẹ mua cho tôi ba bộ quần áo mới." } },
      { zh: "把", py: "bǎ", hv: "BẢ", vi: "chiếc, cái (lượng từ của ô dù, vật có tay cầm)", tip: "Bộ Tài gẩy (扌 tay cầm) + 巴 → lượng từ cho vật có cán cầm như ô, ghế.", ex: { zh: "我有两把雨伞。", py: "Wǒ yǒu liǎng bǎ yǔsǎn.", vi: "Tôi có hai chiếc ô." } },
      { zh: "雨", py: "yǔ", hv: "VŨ", vi: "mưa", tip: "Hình những hạt 'mưa' (四个点) rơi từ đám mây trên bầu trời (下雨: trời mưa, 雨伞: ô).", ex: { zh: "今天下雨。", py: "Jīntiān xià yǔ.", vi: "Hôm nay trời mưa." } },
      { zh: "平板电脑", py: "píngbǎn diànnǎo", hv: "BÌNH BẢN ĐIỆN NÃO", vi: "máy tính bảng", tip: "平板 (tấm phẳng) + 电脑 (máy tính) → 'máy tính bảng' (iPad).", ex: { zh: "我要买一个平板电脑。", py: "Wǒ yào mǎi yí gè píngbǎn diànnǎo.", vi: "Tôi muốn mua một chiếc máy tính bảng." } },
      { zh: "本", py: "běn", hv: "BẢN", vi: "quyển, cuốn (lượng từ của sách, từ điển)", tip: "Chữ 木 (cây gỗ) thêm nét gạch ở gốc → giấy làm từ gỗ đóng thành 'quyển' sách.", ex: { zh: "老师给我两本书。", py: "Lǎoshī gěi wǒ liǎng běn shū.", vi: "Thầy giáo đưa cho tôi hai quyển sách." } },
      { zh: "词典", py: "cídiǎn", hv: "TỪ ĐIỂN", vi: "từ điển", tip: "词 (từ ngữ) + 典 (sách kinh điển).", ex: { zh: "这本词典多少钱？", py: "Zhè běn cídiǎn duōshao qián?", vi: "Quyển từ điển này bao nhiêu tiền?" } },
      { zh: "优盘", py: "yōupán", hv: "ƯU BÀN", vi: "USB", tip: "优 (âm U) + 盘 (ổ đĩa) → ổ đĩa USB (còn viết là U盘).", ex: { zh: "这是一个新优盘。", py: "Zhè shì yí gè xīn yōupán.", vi: "Đây là một chiếc USB mới." } },
      { zh: "支", py: "zhī", hv: "CHI", vi: "cây, chiếc (lượng từ của bút)", tip: "十 + 又 (bàn tay cầm vật thon dài) → lượng từ cho bút: 一支笔.", ex: { zh: "我有三支笔。", py: "Wǒ yǒu sān zhī bǐ.", vi: "Tôi có ba cây bút." } },
      { zh: "笔", py: "bǐ", hv: "BÚT", vi: "bút", tip: "Bộ Trúc (⺮ tre) ở trên + 毛 (lông) ở dưới → xưa lấy thân tre gắn lông thú làm 'bút'!", ex: { zh: "这是一支毛笔。", py: "Zhè shì yì zhī máobǐ.", vi: "Đây là một cây bút lông." } }
    ],
    dialogue: [
      { spk: "A", zh: "你没有箱子吗？", py: "Nǐ méiyǒu xiāngzi ma?", vi: "Bạn không có va-li à?" },
      { spk: "B", zh: "有啊，我的在这儿呢。", py: "Yǒu a, wǒ de zài zhèr ne.", vi: "Có chứ, cái của tôi ở đây này." },
      { spk: "A", zh: "我的很重，你的重不重？", py: "Wǒ de hěn zhòng, nǐ de zhòng bu zhòng?", vi: "Cái của tôi rất nặng, cái của bạn có nặng không?" },
      { spk: "B", zh: "这个黑的很重，那个红的比较轻。", py: "Zhège hēi de hěn zhòng, nàge hóng de bǐjiào qīng.", vi: "Cái màu đen này rất nặng, cái màu đỏ kia khá nhẹ." },
      { spk: "A", zh: "你的箱子里是什么？这是不是中药？", py: "Nǐ de xiāngzi lǐ shì shénme? Zhè shì bu shì zhōngyào?", vi: "Trong va-li của bạn có gì thế? Đây có phải thuốc Đông y không?" },
      { spk: "B", zh: "不是药，是茶叶。", py: "Bú shì yào, shì cháyè.", vi: "Không phải thuốc, là lá trà đấy." }
    ],
    grammar: [
      { title: "Câu hỏi Chính - Phản (A 不 A)", desc: "Lặp lại động từ/tính từ ở dạng khẳng định + phủ định: 是不是 (có phải không?), 重不重 (có nặng không?), 有没有 (có không?). Không dùng thêm 吗!" },
      { title: "Cụm chữ 的 rút gọn", desc: "我的 (cái của tôi), 黑的 (cái màu đen), 红的 (cái màu đỏ) khi đã rõ danh từ đang nhắc tới." }
    ]
  },
  {
    id: 14,
    titleZh: "你的车是新的还是旧的",
    titlePy: "Nǐ de chē shì xīn de háishì jiù de",
    titleVi: "Xe của bạn mới hay cũ?",
    icon: "🚲",
    color: "#4F46E5",
    vocab: [
      { zh: "最近", py: "zuìjìn", hv: "TỐI CẬN", vi: "gần đây, dạo này", tip: "最 (nhất) + 近 (gần) → khoảng thời gian 'gần đây'.", ex: { zh: "你最近身体好吗？", py: "Nǐ zuìjìn shēntǐ hǎo ma?", vi: "Dạo này sức khỏe bạn tốt không?" } },
      { zh: "刚", py: "gāng", hv: "CƯƠNG", vi: "vừa mới", tip: "Đứng trước động từ: 刚开学 (vừa mới khai giảng).", ex: { zh: "刚开学，有点儿忙。", py: "Gāng kāixué, yǒudiǎnr máng.", vi: "Vừa mới khai giảng, hơi bận một chút." } },
      { zh: "开学", py: "kāixué", hv: "KHAI HỌC", vi: "khai giảng", tip: "开 (mở) + 学 (học) → 'khai giảng'.", ex: { zh: "明天开学。", py: "Míngtiān kāixué.", vi: "Ngày mai khai giảng." } },
      { zh: "有点儿", py: "yǒudiǎnr", hv: "HỮU ĐIỂM NHI", vi: "hơi, có chút (thường đi với nghĩa không vui/tiêu cực)", tip: "Đứng TRƯỚC tính từ: 有点儿忙 (hơi bận), 有点儿贵 (hơi đắt).", ex: { zh: "我有点儿累。", py: "Wǒ yǒudiǎnr lèi.", vi: "Tôi hơi mệt một chút." } },
      { zh: "还是", py: "háishì", hv: "HOÀN THỊ", vi: "hay là (dùng trong câu hỏi lựa chọn)", tip: "A 还是 B? — Luôn dùng để hỏi lựa chọn!", ex: { zh: "你喝茶还是喝咖啡？", py: "Nǐ hē chá háishì hē kāfēi?", vi: "Bạn uống trà hay uống cà phê?" } },
      { zh: "咖啡", py: "kāfēi", hv: "CÀ PHÊ", vi: "cà phê", tip: "Cả hai chữ đều có bộ Khẩu (口) — phiên âm trực tiếp từ 'coffee'!", ex: { zh: "我喝咖啡。", py: "Wǒ hē kāfēi.", vi: "Tôi uống cà phê." } },
      { zh: "杯", py: "bēi", hv: "BÔI", vi: "cốc, ly, tách", tip: "Bộ Mộc (木) + 不 → cái 'cốc'.", ex: { zh: "一杯咖啡", py: "Yì bēi kāfēi", vi: "Một cốc cà phê" } },
      { zh: "车", py: "chē", hv: "XA", vi: "xe", tip: "Hình chiếc xe hai bánh nhìn từ trên xuống.", ex: { zh: "这是我的车。", py: "Zhè shì wǒ de chē.", vi: "Đây là xe của tôi." } },
      { zh: "自行车", py: "zìxíngchē", hv: "TỰ HÀNH XA", vi: "xe đạp", tip: "自 (tự) + 行 (đi) + 车 (xe) → 'xe đạp'.", ex: { zh: "我的自行车是新的。", py: "Wǒ de zìxíngchē shì xīn de.", vi: "Xe đạp của tôi là xe mới." } },
      { zh: "旧", py: "jiù", hv: "CỰU", vi: "cũ", tip: "丨 + 日 (mặt trời qua nhiều ngày) → thành đồ 'cũ'.", ex: { zh: "是新的还是旧的？", py: "Shì xīn de háishì jiù de?", vi: "Là cái mới hay cái cũ?" } },
      { zh: "颜色", py: "yánsè", hv: "NHAN SẮC", vi: "màu sắc", tip: "颜 (màu/mặt) + 色 (sắc) → 'màu sắc'.", ex: { zh: "什么颜色的？", py: "Shénme yánsè de?", vi: "Màu gì thế?" } },
      { zh: "蓝", py: "lán", hv: "LAM", vi: "màu xanh lam", tip: "Bộ Thảo (艹 cây chàm nhuộm màu xanh lam).", ex: { zh: "蓝的。", py: "Lán de.", vi: "Màu xanh lam." } },
      { zh: "辆", py: "liàng", hv: "LƯỢNG", vi: "chiếc (lượng từ cho xe cộ)", tip: "Bộ Xa (车) + 两 → lượng từ chuyên dùng cho xe: 一辆车.", ex: { zh: "一辆自行车", py: "Yí liàng zìxíngchē", vi: "Một chiếc xe đạp" } },
      { zh: "啊", py: "a", hv: "A", vi: "à, ồ (thán từ / trợ từ ngữ khí)", tip: "口 (miệng) + 阿 → biểu thị ngạc nhiên hoặc vỡ lẽ.", ex: { zh: "啊，在这儿呢！", py: "À, zài zhèr ne!", vi: "À, ở đây này!" } }
    ],
    dialogue: [
      { spk: "A", zh: "经理，好久不见！最近身体好吗？", py: "Jīnglǐ, hǎojiǔ bújiàn! Zuìjìn shēntǐ hǎo ma?", vi: "Giám đốc, lâu rồi không gặp! Dạo này sức khỏe anh tốt không?" },
      { spk: "B", zh: "很好。你最近忙吗？", py: "Hěn hǎo. Nǐ zuìjìn máng ma?", vi: "Rất tốt. Dạo này bạn có bận không?" },
      { spk: "A", zh: "刚开学，有点儿忙。您喝茶还是喝咖啡？", py: "Gāng kāixué, yǒudiǎnr máng. Nín hē chá háishì hē kāfēi?", vi: "Vừa mới khai giảng, hơi bận chút. Ngài uống trà hay uống cà phê?" },
      { spk: "B", zh: "喝茶吧。", py: "Hē chá ba.", vi: "Uống trà nhé." },
      { spk: "A", zh: "你的自行车是新的还是旧的？", py: "Nǐ de zìxíngchē shì xīn de háishì jiù de?", vi: "Xe đạp của bạn là xe mới hay xe cũ?" },
      { spk: "B", zh: "是新的，蓝的。啊，我的车呢？", py: "Shì xīn de, lán de. À, wǒ de chē ne?", vi: "Là xe mới, màu xanh lam. Ôi, xe của tôi đâu rồi?" }
    ],
    grammar: [
      { title: "Câu hỏi lựa chọn: A 还是 B？", desc: "Đưa ra 2 lựa chọn để đối phương chọn 1. VD: 你的车是新的还是旧的？(Xe bạn mới hay cũ?)" },
      { title: "Câu hỏi tỉnh lược với 呢", desc: "Danh từ + 呢？ dùng hỏi vị trí (= ...在哪儿？). VD: 我的车呢？(Xe của tôi đâu rồi?)" },
      { title: "Cách dùng 有点儿 + Tính từ", desc: "Diễn tả mức độ 'hơi...' (thường mang ý phàn nàn nhẹ): 有点儿忙 (hơi bận), 有点儿贵 (hơi đắt)." }
    ]
  },
  {
    id: 15,
    titleZh: "你家有几口人",
    titlePy: "Nǐ jiā yǒu jǐ kǒu rén",
    titleVi: "Nhà bạn có mấy người?",
    icon: "👨‍👩‍👧‍👦",
    color: "#E11D48",
    vocab: [
      { zh: "全", py: "quán", hv: "TOÀN", vi: "toàn bộ, tất cả", tip: "人 (người) che trên 王 (vua) → 'toàn bộ' (全国 cả nước, 全家 cả nhà).", ex: { zh: "这本书不全。", py: "Zhè běn shū bù quán.", vi: "Quyển sách này không đủ bộ." } },
      { zh: "照片", py: "zhàopiàn", hv: "CHIẾU PHIẾN", vi: "bức ảnh, tấm ảnh", tip: "照 (chụp/chiếu) + 片 (tấm mỏng) → 'bức ảnh'.", ex: { zh: "你有全家的照片吗？", py: "Nǐ yǒu quánjiā de zhàopiàn ma?", vi: "Bạn có ảnh cả gia đình không?" } },
      { zh: "张", py: "zhāng", hv: "TRƯƠNG", vi: "tấm, chiếc (lượng từ cho ảnh, giấy, bàn)", tip: "弓 (cây cung) + 长 (dài) → căng phẳng ra như tờ giấy, bức ảnh, mặt bàn: 一张照片.", ex: { zh: "一张全家人的照片", py: "Yì zhāng quánjiā rén de zhàopiàn", vi: "Một tấm ảnh cả gia đình" } },
      { zh: "看", py: "kàn", hv: "KHÁN", vi: "nhìn, xem, đọc", tip: "Bàn tay (手 rút gọn) che trên con mắt (目) → đưa tay che nắng để 'nhìn' xa!", ex: { zh: "你看！", py: "Nǐ kàn!", vi: "Bạn nhìn xem!" } },
      { zh: "只", py: "zhǐ", hv: "CHỈ", vi: "chỉ, duy nhất", tip: "Phó từ đứng trước động từ: 我只喜欢你 (Tôi chỉ thích bạn).", ex: { zh: "我只喜欢你。", py: "Wǒ zhǐ xǐhuan nǐ.", vi: "Tôi chỉ thích bạn." } },
      { zh: "姐姐", py: "jiějie", hv: "TỶ TỶ", vi: "chị gái", tip: "女 (phụ nữ) + 且 → 'chị gái'.", ex: { zh: "我只有姐姐，没有哥哥。", py: "Wǒ zhǐ yǒu jiějie, méiyǒu gēge.", vi: "Tôi chỉ có chị gái, không có anh trai." } },
      { zh: "做", py: "zuò", hv: "TÁC", vi: "làm", tip: "亻 (người) + 故 → người 'làm' việc.", ex: { zh: "你在做什么？", py: "Nǐ zài zuò shénme?", vi: "Bạn đang làm gì thế?" } },
      { zh: "大夫", py: "dàifu", hv: "ĐẠI PHU", vi: "bác sĩ", tip: "Cách gọi bác sĩ phổ biến trong giao tiếp (đọc là dàifu; 看大夫: khám bệnh).", ex: { zh: "我爸爸是大夫。", py: "Wǒ bàba shì dàifu.", vi: "Bố tôi là bác sĩ." } },
      { zh: "医院", py: "yīyuàn", hv: "Y VIỆN", vi: "bệnh viện", tip: "医 (y học) + 院 (viện/sân lớn) → 'bệnh viện'.", ex: { zh: "他在医院工作。", py: "Tā zài yīyuàn gōngzuò.", vi: "Ông ấy làm việc ở bệnh viện." } },
      { zh: "公司", py: "gōngsī", hv: "CÔNG TY", vi: "công ty", tip: "公 (công chung) + 司 (quản lý) → 'công ty'.", ex: { zh: "她也在公司工作。", py: "Tā yě zài gōngsī gōngzuò.", vi: "Cô ấy cũng làm việc ở công ty." } },
      { zh: "商店", py: "shāngdiàn", hv: "THƯƠNG ĐIẾM", vi: "cửa hàng", tip: "商 (thương mại) + 店 (tiệm) → 'cửa hàng'.", ex: { zh: "大商店", py: "Dà shāngdiàn", vi: "Cửa hàng lớn" } },
      { zh: "律师", py: "lǜshī", hv: "LUẬT SƯ", vi: "luật sư", tip: "律 (pháp luật) + 师 (thầy/chuyên gia).", ex: { zh: "他是我公司的律师。", py: "Tā shì wǒ gōngsī de lǜshī.", vi: "Anh ấy là luật sư của công ty tôi." } },
      { zh: "外贸", py: "wàimào", hv: "NGOẠI MẬU", vi: "ngoại thương, thương mại", tip: "外 (nước ngoài) + 贸 (mậu dịch/buôn bán) → buôn bán quốc tế là 'ngoại thương'.", ex: { zh: "是一家外贸公司。", py: "Shì yì jiā wàimào gōngsī.", vi: "Là một công ty ngoại thương." } },
      { zh: "小", py: "xiǎo", hv: "TIỂU", vi: "nhỏ, bé", tip: "Nét sổ ở giữa chia đôi hai chấm nhỏ → rất 'nhỏ bé' (trái nghĩa với 大 to).", ex: { zh: "一家小公司", py: "Yì jiā xiǎo gōngsī", vi: "Một công ty nhỏ" } },
      { zh: "员工", py: "yuángōng", hv: "VIÊN CÔNG", vi: "nhân viên", tip: "员 (thành viên) + 工 (công việc) → người làm việc trong công ty là 'nhân viên'.", ex: { zh: "我的公司有二百个员工。", py: "Wǒ de gōngsī yǒu èrbǎi gè yuángōng.", vi: "Công ty tôi có 200 nhân viên." } },
      { zh: "大概", py: "dàgài", hv: "ĐẠI KHÁI", vi: "khoảng, khoảng chừng", tip: "Dùng khi ước lượng số lượng: 大概有一百多个 (khoảng hơn 100 người).", ex: { zh: "大概有一百个。", py: "Dàgài yǒu yìbǎi gè.", vi: "Khoảng chừng 100 người." } },
      { zh: "多", py: "duō", hv: "ĐA", vi: "hơn (dùng sau chữ số), nhiều", tip: "Số chia hết cho 10: Số + 多 + Lượng từ + N (十多个学生). Không chia hết cho 10: Số + Lượng từ + 多 + N (两碗多米饭).", ex: { zh: "我的班有十多个学生。", py: "Wǒ de bān yǒu shí duō gè xuésheng.", vi: "Lớp tôi có hơn mười học sinh." } },
      { zh: "外国", py: "wàiguó", hv: "NGOẠI QUỐC", vi: "nước ngoài", tip: "外 (bên ngoài) + 国 (nước) → 外国公司 (công ty nước ngoài).", ex: { zh: "我去外国留学。", py: "Wǒ qù wàiguó liúxué.", vi: "Tôi đi nước ngoài du học." } }
    ],
    dialogue: [
      { spk: "A", zh: "你家有几口人？", py: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?" },
      { spk: "B", zh: "我家有四口人：爸爸、妈妈、姐姐和我。", py: "Wǒ jiā yǒu sì kǒu rén: bàba, māmā, jiějie hé wǒ.", vi: "Nhà tôi có 4 người: bố, mẹ, chị gái và tôi." },
      { spk: "A", zh: "你爸爸妈妈做什么工作？", py: "Nǐ bàba māmā zuò shénme gōngzuò?", vi: "Bố mẹ bạn làm nghề gì?" },
      { spk: "B", zh: "我爸爸是大夫，在医院工作。我妈妈是律师。", py: "Wǒ bàba shì dàifu, zài yīyuàn gōngzuò. Wǒ māmā shì lǜshī.", vi: "Bố tôi là bác sĩ, làm ở bệnh viện. Mẹ tôi là luật sư." },
      { spk: "A", zh: "你们是一家什么公司？有多少职员？", py: "Nǐmen shì yì jiā shénme gōngsī? Yǒu duōshao zhíyuán?", vi: "Công ty các bạn là công ty gì? Có bao nhiêu nhân viên?" },
      { spk: "B", zh: "是一家外贸公司，大概有一百多职员。", py: "Shì yì jiā wàimào gōngsī, dàgài yǒu yìbǎi duō zhíyuán.", vi: "Là một công ty ngoại thương, có khoảng hơn 100 nhân viên." }
    ],
    grammar: [
      { title: "Câu chữ 有 (có) chỉ sở hữu / tồn tại", desc: "Khẳng định: A + 有 + B | Phủ định: A + 没有 + B | Hỏi: A + 有没有 + B？" },
      { title: "Lượng từ 口 cho thành viên gia đình", desc: "你家有几口人？→ 我家有四口人 (Nhà tôi có 4 người)." },
      { title: "Phân biệt 几 (mấy) và 多少 (bao nhiêu)", desc: "几 dùng hỏi số nhỏ (<10) và bắt buộc có lượng từ (几口人). 多少 hỏi số bất kỳ, có thể lược lượng từ (多少职员)." }
    ]
  }
];
