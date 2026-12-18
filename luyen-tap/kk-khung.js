/* KK-EDU GIA SƯ SỐ - bản 4.0 (18/12/2026), đổi tên hiển thị ở bản 4.1 (18/12/2026)
   MÔ HÌNH HỌC LIỆU GIA SƯ SỐ: nửa "Chương trình Việt Nam" + nửa "Phương pháp quốc tế".
   Tác giả mô hình, tên gọi, lời văn và cách sắp xếp: Nguyễn Duy Điển. © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền.
   Tệp này chỉ chứa dữ liệu khung và vài hàm dựng chữ; dùng chung cho Trang chủ (trang sách, trang Quản trị) và Phòng luyện. */
(function (g) {
  "use strict";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* 1. THƯ VIỆN LĂNG KÍNH: tên và cách diễn đạt do KK-EDU đặt; "goc" là các nền giáo dục gợi ý tưởng (xem NEN) */
  var LK = {
    uoc:  { ten: "Ước lượng trước", y: "Đoán khoảng kết quả trước khi tính, để biết đáp án có hợp lý không.", goc: ["NL", "JP", "US"] },
    loi:  { ten: "Soi lỗi", y: "Đọc một kết quả có thể sai, kiểm tra lại và sửa cho đúng.", goc: ["JP", "DE", "GB"] },
    mau:  { ten: "Mẫu rồi mình", y: "Xem một bài mẫu đã giải, rồi tự làm bài cùng dạng với số khác.", goc: ["AU", "SG"] },
    thanh:{ ten: "Thanh số", y: "Vẽ các đại lượng thành những thanh dài ngắn để nhìn ra quan hệ trước khi tính.", goc: ["SG"] },
    cam:  { ten: "Cầm - Nhìn - Viết", y: "Đi từ đồ vật thật, sang hình vẽ, rồi mới tới kí hiệu.", goc: ["SG", "IT", "CZ"] },
    doi:  { ten: "Toán đời thật", y: "Bài toán bắt đầu từ một tình huống có thật, người học tự rút ra phép tính.", goc: ["NL", "FI", "DK"] },
    bien: { ten: "Đổi một thứ", y: "Giữ nguyên mọi thứ, chỉ đổi một yếu tố, để thấy yếu tố đó tác động thế nào.", goc: ["CN", "SE", "HK"] },
    lieu: { ten: "Đọc số liệu", y: "Đọc bảng và biểu đồ, đặt câu hỏi, rút ra kết luận có căn cứ.", goc: ["NZ", "EE", "US"] },
    tien: { ten: "Tiền và lựa chọn", y: "Tính toán gắn với chi tiêu, tiết kiệm, lãi suất và quyết định hằng ngày.", goc: ["CA", "AU", "PL"] },
    thu:  { ten: "Đoán - Thử - Giải thích", y: "Nêu dự đoán, kiểm tra bằng số liệu hoặc thí nghiệm, rồi giải thích chỗ khác nhau.", goc: ["FR", "US", "FI"] },
    may:  { ten: "Nghĩ như máy", y: "Chia việc thành bước, tìm quy luật, viết quy tắc rõ đến mức máy làm theo được.", goc: ["EE", "IL", "KR"] },
    mo:   { ten: "Một đề, nhiều lối", y: "Một bài có nhiều cách giải; so các cách để chọn cách gọn nhất.", goc: ["JP", "CZ", "HU"] },
    muc:  { ten: "Ba bậc yêu cầu", y: "Mỗi chủ đề có ba bậc: Làm lại - Nối lại - Nghĩ xa.", goc: ["DE", "AT", "SI"] },
    nhip: { ten: "Bốn nhịp giải bài", y: "Hiểu đề - Lập kế hoạch - Thực hiện - Nhìn lại. Trợ lý gợi ý theo đúng bốn nhịp này.", goc: ["HU"] },
    doc:  { ten: "Đọc có câu hỏi", y: "Dự đoán, đặt câu hỏi, làm rõ, tóm tắt: bốn việc luân phiên khi đọc một văn bản.", goc: ["US", "AU"] },
    noi:  { ten: "Nói để nghĩ", y: "Nói thành lời cách mình nghĩ, nghe bạn nói, rồi chỉnh lại ý của mình.", goc: ["GB", "JP"] },
    nguon:{ ten: "Đọc nguồn như nhà nghiên cứu", y: "Ai viết, viết khi nào, để làm gì, nguồn khác nói sao.", goc: ["GB", "US", "DE"] },
    haiphia:{ ten: "Hai phía một vấn đề", y: "Trình bày cho đủ hai phía của một vấn đề còn tranh luận trước khi nêu ý mình.", goc: ["DE", "US"] },
    duan: { ten: "Dự án có sản phẩm", y: "Học qua một việc làm ra sản phẩm thật, có người dùng thật.", goc: ["DK", "FI", "CA"] },
    choi: { ten: "Chơi là học", y: "Trẻ học qua chơi có chủ đích; người lớn quan sát, hỏi mở, không làm thay.", goc: ["IE", "NZ", "IT"] },
    cathe:{ ten: "Biết - Làm - Hiểu", y: "Mỗi bài nêu rõ điều cần biết, việc cần làm được và ý lớn cần hiểu.", goc: ["CA", "TW", "NO"] },
    khop: { ten: "Mục tiêu - việc học - cách đánh giá khớp nhau", y: "Đánh giá đúng điều đã nêu ở mục tiêu và đã luyện trong bài.", goc: ["AU", "HK"] },
    dich: { ten: "Đích chung, đường riêng", y: "Chương trình chỉ chốt đích phải đạt; lời giảng, ví dụ và bài tập là phần sáng tạo riêng.", goc: ["BE", "MO", "CH"] }
  };

  /* 2. BA MƯƠI NỀN GIÁO DỤC: "lay" = ý tưởng tham khảo (ý tưởng, không chép lời văn); "nguon" = dẫn chứng ở mức khung, chỉ hiện cho Quản trị */
  var NEN = [
    { ma: "SG", ten: "Singapore", lay: "Dạy toán theo ba bước cụ thể - hình ảnh - trừu tượng; vẽ mô hình thanh để giải toán có lời văn; học chắc từng bậc.", nguon: "Bộ Giáo dục Singapore, Mathematics Syllabus Primary One to Six (áp dụng từ 2021)." },
    { ma: "JP", ten: "Nhật Bản", lay: "Giờ học giải quyết vấn đề có cấu trúc; so sánh nhiều cách giải của học sinh; nghiên cứu bài học giữa các giáo viên.", nguon: "Bộ Giáo dục Nhật Bản (MEXT), Course of Study, bản sửa đổi 2017; Stigler và Hiebert, The Teaching Gap (1999)." },
    { ma: "KR", ten: "Hàn Quốc", lay: "Năng lực số và tư duy tính toán đưa vào chương trình chung; THPT học theo tín chỉ.", nguon: "Bộ Giáo dục Hàn Quốc, 2022 Revised National Curriculum." },
    { ma: "CN", ten: "Trung Quốc (Thượng Hải)", lay: "Dạy bằng biến thể: đổi có chủ đích từng yếu tố của bài toán để lộ ra cấu trúc.", nguon: "Gu, Huang và Marton (2004), Teaching with Variation; Chuẩn chương trình giáo dục bắt buộc 2022." },
    { ma: "HK", ten: "Hồng Kông (Trung Quốc)", lay: "Đánh giá vì việc học; chuỗi bài tập thay đổi dần độ khó.", nguon: "Cục Giáo dục Hồng Kông, Mathematics Education Key Learning Area Curriculum Guide (2017)." },
    { ma: "TW", ten: "Đài Loan (Trung Quốc)", lay: "Chương trình 12 năm lấy năng lực cốt lõi làm trục: tự chủ, tương tác, cùng tốt.", nguon: "Curriculum Guidelines of 12-Year Basic Education (áp dụng từ 2019)." },
    { ma: "MO", ten: "Ma Cao (Trung Quốc)", lay: "Yêu cầu học lực cơ bản theo từng giai đoạn, làm mốc tối thiểu cho mọi trường.", nguon: "Cục Giáo dục và Phát triển Thanh thiếu niên Ma Cao, Requirements of Basic Academic Attainments." },
    { ma: "EE", ten: "Estonia", lay: "Năng lực số xuyên các môn; học lập trình và dữ liệu từ sớm.", nguon: "Chương trình quốc gia cho trường cơ bản của Estonia (2011, cập nhật 2023); chương trình ProgeTiger (từ 2012)." },
    { ma: "FI", ten: "Phần Lan", lay: "Học theo hiện tượng liên môn; năng lực xuyên suốt; đánh giá để giúp học, không để xếp hạng.", nguon: "Cơ quan Giáo dục Quốc gia Phần Lan, National Core Curriculum for Basic Education 2014." },
    { ma: "SE", ten: "Thụy Điển", lay: "Lí thuyết biến thể trong thiết kế bài học; lập trình nằm trong môn Toán.", nguon: "Skolverket, Lgr22; Marton (2015), Necessary Conditions of Learning." },
    { ma: "NO", ten: "Na Uy", lay: "Ít chủ đề hơn nhưng học sâu; mỗi môn có các yếu tố cốt lõi.", nguon: "Cơ quan Giáo dục Na Uy, chương trình LK20 (áp dụng từ 2020)." },
    { ma: "DK", ten: "Đan Mạch", lay: "Bài tập dự án có sản phẩm; học gắn với vấn đề thật của cộng đồng.", nguon: "Bộ Trẻ em và Giáo dục Đan Mạch, Fælles Mål cho Folkeskolen." },
    { ma: "NL", ten: "Hà Lan", lay: "Giáo dục toán học thực tế: bắt đầu từ tình huống có nghĩa, toán học hóa dần; coi trọng ước lượng.", nguon: "Freudenthal (1991), Revisiting Mathematics Education; Viện Freudenthal, Đại học Utrecht." },
    { ma: "BE", ten: "Bỉ (vùng Flanders)", lay: "Nhà nước chỉ quy định đích tối thiểu phải đạt; nhà trường tự chọn con đường.", nguon: "Chính quyền vùng Flanders, bộ mục tiêu tối thiểu (eindtermen) cho giáo dục trung học, cải cách 2019." },
    { ma: "DE", ten: "Đức", lay: "Chuẩn năng lực với ba vùng yêu cầu: tái hiện, liên hệ, khái quát và phản biện; nguyên tắc trình bày đủ các phía trong giáo dục công dân.", nguon: "Hội nghị Bộ trưởng Văn hóa các bang (KMK), Bildungsstandards (2003, sửa đổi 2022); Đồng thuận Beutelsbach (1976)." },
    { ma: "AT", ten: "Áo", lay: "Mô hình năng lực hai chiều: nội dung và hành động.", nguon: "Bộ Giáo dục Áo, Bildungsstandards và kì thi tốt nghiệp chuẩn hóa theo năng lực." },
    { ma: "CH", ten: "Thụy Sĩ", lay: "Bậc năng lực nối liền qua ba chu kì học, thấy rõ đường tiến.", nguon: "Hội nghị Giám đốc Giáo dục các bang nói tiếng Đức, Lehrplan 21 (2014)." },
    { ma: "FR", ten: "Pháp", lay: "Khoa học qua tìm tòi: trẻ tự làm, tự ghi, tự giải thích.", nguon: "Chương trình La main à la pâte (từ 1996, Viện Hàn lâm Khoa học Pháp); Socle commun (2015)." },
    { ma: "GB", ten: "Vương quốc Anh", lay: "Ba mục tiêu của môn Toán: thành thạo, lập luận, giải quyết vấn đề; phản hồi trong lúc học; nói thành lời để nghĩ.", nguon: "Bộ Giáo dục Anh, National Curriculum in England (2014); Black và Wiliam (1998), Inside the Black Box; Curriculum for Excellence của Scotland." },
    { ma: "IE", ten: "Ireland", lay: "Khung học qua chơi cho trẻ nhỏ; các kĩ năng then chốt ở trung học.", nguon: "Hội đồng Chương trình và Đánh giá Quốc gia Ireland (NCCA), Aistear (2009); Framework for Junior Cycle (2015)." },
    { ma: "PL", ten: "Ba Lan", lay: "Yêu cầu chung đặt lập luận và mô hình hóa lên trước danh mục kiến thức; giáo dục tài chính, kinh doanh ở trung học.", nguon: "Bộ Giáo dục Ba Lan, Podstawa programowa (chương trình cốt lõi, 2017)." },
    { ma: "CZ", ten: "Séc", lay: "Toán học qua các môi trường quen thuộc để trẻ tự phát hiện quy luật.", nguon: "Chương trình khung giáo dục của Séc; phương pháp của Milan Hejný (toán học định hướng theo sơ đồ)." },
    { ma: "HU", ten: "Hungary", lay: "Bốn giai đoạn giải toán; dạy toán phức hợp qua trò chơi và vật thật; âm nhạc qua hát.", nguon: "Pólya (1945), How to Solve It; công trình của Varga Tamás; quan niệm giáo dục âm nhạc của Kodály." },
    { ma: "SI", ten: "Slovenia", lay: "Chuẩn kiến thức ghi theo bậc, có bậc tối thiểu mọi học sinh phải đạt.", nguon: "Viện Giáo dục Slovenia, các chương trình môn học của trường cơ bản (2011, đang cập nhật)." },
    { ma: "IT", ten: "Ý", lay: "Đồ dùng giác quan cho trẻ nhỏ; trẻ diễn đạt bằng nhiều cách; môi trường là người thầy thứ ba.", nguon: "Montessori (1909), Phương pháp sư phạm khoa học; cách tiếp cận Reggio Emilia (Loris Malaguzzi); Indicazioni nazionali (2012)." },
    { ma: "IL", ten: "Israel", lay: "Khoa học máy tính ở trung học dạy xen kẽ lí thuyết và thực hành.", nguon: "Gal-Ezer, Beeri, Harel và Yehudai (1995), A High-School Program in Computer Science." },
    { ma: "CA", ten: "Canada", lay: "Hiểu biết tài chính và lập trình trong môn Toán; mô hình Biết - Làm - Hiểu; học dựa trên vấn đề ở đại học.", nguon: "Ontario, The Ontario Curriculum Grades 1-8: Mathematics (2020); British Columbia, chương trình Know-Do-Understand; Đại học McMaster (học dựa trên vấn đề, từ 1969)." },
    { ma: "US", ten: "Hoa Kỳ", lay: "Tám thói quen thực hành toán học; khoa học ba chiều; mô hình bài học 5E; đọc tài liệu như nhà sử học.", nguon: "Common Core State Standards for Mathematics (2010); Next Generation Science Standards (2013); Bybee và cộng sự, mô hình 5E của BSCS." },
    { ma: "AU", ten: "Úc", lay: "Ví dụ mẫu giảm dần theo lí thuyết tải nhận thức; năng lực chung xuyên môn; dạy viết theo thể loại; sự khớp nhau giữa mục tiêu, việc học và đánh giá.", nguon: "ACARA, Australian Curriculum bản 9.0 (2022); Sweller (1988); Biggs (1996), Constructive Alignment." },
    { ma: "NZ", ten: "New Zealand", lay: "Chu trình tìm hiểu thống kê; năng lực then chốt; chương trình mầm non dệt từ nhiều sợi.", nguon: "Bộ Giáo dục New Zealand, The New Zealand Curriculum (2007); Te Whāriki (2017); Wild và Pfannkuch (1999)." }
  ];

  /* 3. KHUNG THEO NHÓM MÔN: "goc" = nửa Chương trình Việt Nam, "the" = các lăng kính của nửa Phương pháp quốc tế */
  var GOC_PT = "Mục tiêu từng bài bám yêu cầu cần đạt của Chương trình giáo dục phổ thông 2018; tên bài và thứ tự chủ đề đi theo chương trình.";
  var GOC_TU = "Lời giảng, ví dụ, hình vẽ và bài tập do KK-EDU tự soạn, không chép sách giáo khoa.";
  var NHOM = {
    mamnon:   { ten: "Mầm non", goc: ["Nội dung bám năm lĩnh vực phát triển của Chương trình giáo dục mầm non.", "Hoạt động viết cho cha mẹ và cô giáo tổ chức cùng trẻ, mỗi lần 10-15 phút."], the: ["choi", "cam", "noi"] },
    toan:     { ten: "Toán và các môn toán học", goc: [GOC_PT, GOC_TU], the: ["thanh", "bien", "uoc", "nhip"] },
    khtn:     { ten: "Khoa học tự nhiên", goc: [GOC_PT, GOC_TU], the: ["thu", "doi", "lieu", "uoc"] },
    tin:      { ten: "Tin học, công nghệ, dữ liệu", goc: [GOC_PT, GOC_TU], the: ["may", "lieu", "duan"] },
    ngonngu:  { ten: "Ngôn ngữ và văn học", goc: [GOC_PT, GOC_TU], the: ["doc", "noi", "mo"] },
    xahoi:    { ten: "Khoa học xã hội, công dân, kinh tế", goc: [GOC_PT, GOC_TU], the: ["nguon", "haiphia", "tien", "duan"] },
    nghethuat:{ ten: "Nghệ thuật", goc: [GOC_PT, GOC_TU], the: ["cam", "noi", "duan"] },
    thechat:  { ten: "Giáo dục thể chất", goc: [GOC_PT, GOC_TU], the: ["cathe", "choi", "duan"] },
    tainang:  { ten: "Bồi dưỡng tài năng", goc: ["Chủ đề mở rộng từ chương trình của lớp tương ứng, không học trước chương trình lớp trên.", GOC_TU], the: ["mo", "doi", "muc"] },
    bacsau:   { ten: "Đại học và sau đại học", goc: ["Chuẩn đầu ra tham chiếu Khung trình độ quốc gia Việt Nam và chuẩn chương trình đào tạo của khối ngành.", "Bài viết, ví dụ và bài tập do KK-EDU tự soạn. Nền tảng không cấp văn bằng."], the: ["khop", "duan", "nguon", "lieu"] }
  };
  var CAP = { "Mầm non": "MN", "Tiểu học": "TH", "Trung học cơ sở": "CS", "Trung học phổ thông": "PT", "Đại học": "DH", "Thạc sĩ": "SD", "Tiến sĩ": "SD" };
  var TEN_CAP = { MN: "Mầm non", TH: "Tiểu học", CS: "Trung học cơ sở", PT: "Trung học phổ thông", DH: "Đại học", SD: "Sau đại học" };
  /* nhóm môn đã có bài tập tương tác trong Phòng luyện, theo cấp */
  var CO_BAI = { MN: ["mamnon"], TH: ["toan"], CS: ["toan", "khtn"], PT: ["toan", "khtn"], DH: ["toan", "tin", "xahoi"], SD: ["toan", "tin", "xahoi", "bacsau"] };

  function co(s, ds) { for (var i = 0; i < ds.length; i++) if (s.indexOf(ds[i]) >= 0) return true; return false; }
  function nhomMon(subject, level) {
    var s = String(subject || "");
    if (level === "Mầm non") return "mamnon";
    if (co(s, ["Bồi dưỡng Tài năng"])) return (level === "Đại học" || level === "Thạc sĩ" || level === "Tiến sĩ") ? "bacsau" : "tainang";
    if (co(s, ["Toán", "Giải tích", "Đại số tuyến tính", "Xác suất", "Thống kê"])) return "toan";
    if (co(s, ["Âm nhạc", "Mĩ thuật", "Nghệ thuật"])) return "nghethuat";
    if (co(s, ["Giáo dục thể chất"])) return "thechat";
    if (co(s, ["Tiếng Việt", "Ngữ văn", "Tiếng Anh", "Viết học thuật", "Nhân văn", "Báo chí"])) return "ngonngu";
    if (co(s, ["Tin học", "Công nghệ", "Máy tính", "Khoa học dữ liệu", "Trí tuệ nhân tạo", "Học máy", "Kĩ thuật"])) return "tin";
    if (co(s, ["Lịch sử", "Địa lí", "công dân", "Đạo đức", "pháp luật", "Pháp luật", "trải nghiệm", "quốc phòng", "Khoa học xã hội", "Kinh tế", "Kinh doanh", "chính sách", "Quản trị", "Dịch vụ", "Du lịch"])) return "xahoi";
    if (co(s, ["Khoa học", "Vật lí", "Hóa học", "Sinh học", "Tự nhiên", "Môi trường"])) return "khtn";
    return (level === "Đại học" || level === "Thạc sĩ" || level === "Tiến sĩ") ? "bacsau" : "tainang";
  }
  function lopCua(grade) { var m = /Lớp\s*(\d+)/.exec(String(grade || "")); return m ? +m[1] : 0; }
  /* Mục lục chủ đề của Phòng luyện (mã, cấp, lớp, nhóm môn, tên). Dòng dưới do tools/ban-4-0/dung_trang_luyen.py dựng từ kk-de.js, không sửa tay. */
  /*KK-CD-BEGIN*/var CD = [["mn-dem","MN",[],"mamnon","Đếm đến 10","Làm quen với toán"],["mn-so-sanh","MN",[],"mamnon","Nhiều hơn, ít hơn","Làm quen với toán"],["mn-them-bot","MN",[],"mamnon","Thêm và bớt trong phạm vi 10","Làm quen với toán"],["mn-quy-luat","MN",[],"mamnon","Xếp theo quy luật","Làm quen với toán"],["mn-hinh","MN",[],"mamnon","Nhận biết hình","Làm quen với toán"],["mn-tach-gop","MN",[],"mamnon","Tách và gộp số","Làm quen với toán"],["th-cong-tru-10","TH",[1],"toan","Cộng, trừ trong phạm vi 10","Toán"],["th-cong-tru-khong-nho","TH",[1],"toan","Cộng, trừ không nhớ trong phạm vi 100","Toán"],["th-cong-tru","TH",[2],"toan","Cộng, trừ có nhớ trong phạm vi 100","Toán"],["th-bang-nhan","TH",[2,3],"toan","Bảng nhân","Toán"],["th-chia-du","TH",[3],"toan","Phép chia có dư","Toán"],["th-gap-lan","TH",[3],"toan","Gấp một số lên nhiều lần","Toán"],["th-phan-so","TH",[4,5],"toan","Cộng, trừ hai phân số khác mẫu","Toán"],["th-thap-phan","TH",[5],"toan","Nhân hai số thập phân","Toán"],["th-phan-tram","TH",[5],"toan","Tỉ số phần trăm","Toán"],["th-chu-nhat","TH",[3,4],"toan","Chu vi và diện tích hình chữ nhật","Toán"],["th-doi-don-vi","TH",[3,4,5],"toan","Đổi đơn vị đo","Toán"],["th-trung-binh","TH",[4],"toan","Trung bình cộng","Toán"],["th-tong-hieu","TH",[4],"toan","Tìm hai số khi biết tổng và hiệu","Toán"],["th-chuyen-dong","TH",[5],"toan","Toán chuyển động đều","Toán"],["th-the-tich","TH",[5],"toan","Thể tích hình hộp chữ nhật","Toán"],["th-phan-con-lai","TH",[4,5],"toan","Tìm phần còn lại bằng thanh số","Toán"],["th-mua-hang","TH",[3,4],"toan","Đi chợ và tiền thừa","Toán"],["th-bieu-do","TH",[3,4,5],"toan","Đọc biểu đồ cột","Toán"],["cs-so-nguyen","CS",[6],"toan","Phép tính với số nguyên","Toán"],["cs-ucln-bcnn","CS",[6],"toan","ƯCLN và BCNN","Toán"],["cs-ti-le-thuc","CS",[7],"toan","Tỉ lệ thức","Toán"],["cs-luy-thua","CS",[6,7],"toan","Lũy thừa cùng cơ số","Toán"],["cs-pt-bac-nhat","CS",[8],"toan","Phương trình bậc nhất một ẩn","Toán"],["cs-he-pt","CS",[9],"toan","Hệ hai phương trình bậc nhất hai ẩn","Toán"],["cs-ham-bac-nhat","CS",[8],"toan","Đường thẳng y = ax + b","Toán"],["cs-can","CS",[9],"toan","Đưa thừa số ra ngoài dấu căn","Toán"],["cs-pt-bac-hai","CS",[9],"toan","Phương trình bậc hai một ẩn","Toán"],["cs-pythagore","CS",[8],"toan","Định lí Pythagore","Toán"],["cs-luong-giac","CS",[9],"toan","Đo chiều cao bằng tỉ số lượng giác","Toán"],["cs-thong-ke","CS",[7,8,9],"toan","Số trung bình và trung vị","Toán"],["cs-xac-suat","CS",[8,9],"toan","Xác suất của biến cố","Toán"],["cs-giam-gia","CS",[7,8],"toan","Giảm giá hai lần liên tiếp","Toán"],["cs-toc-do","CS",[7],"khtn","Tốc độ và đổi đơn vị tốc độ","Khoa học tự nhiên"],["cs-khoi-luong-rieng","CS",[8],"khtn","Khối lượng riêng","Khoa học tự nhiên"],["cs-ap-suat","CS",[8],"khtn","Áp suất trên mặt bị ép","Khoa học tự nhiên"],["cs-ohm","CS",[9],"khtn","Đoạn mạch nối tiếp và song song","Khoa học tự nhiên"],["cs-mol","CS",[8],"khtn","Mol và khối lượng mol","Khoa học tự nhiên"],["cs-can-bang","CS",[8],"khtn","Cân bằng phương trình hóa học","Khoa học tự nhiên"],["cs-nong-do","CS",[8],"khtn","Nồng độ phần trăm của dung dịch","Khoa học tự nhiên"],["pt-parabol","PT",[10],"toan","Đỉnh của parabol","Toán"],["pt-luong-giac","PT",[10,11],"toan","Hệ thức lượng giác cơ bản","Toán"],["pt-cap-so","PT",[11],"toan","Cấp số cộng và cấp số nhân","Toán"],["pt-logarit","PT",[11,12],"toan","Quy tắc tính lôgarit","Toán"],["pt-dao-ham","PT",[11,12],"toan","Đạo hàm của hàm đa thức","Toán"],["pt-tich-phan","PT",[12],"toan","Tích phân của hàm đa thức","Toán"],["pt-xac-suat","PT",[10,11],"toan","Xác suất với tổ hợp","Toán"],["pt-vecto","PT",[10],"toan","Tích vô hướng và khoảng cách","Toán"],["pt-bdd","PT",[10],"khtn","Chuyển động thẳng biến đổi đều","Vật lí"],["pt-nem-ngang","PT",[10],"khtn","Chuyển động ném ngang","Vật lí"],["pt-newton","PT",[10],"khtn","Định luật II Newton có ma sát","Vật lí"],["pt-dao-dong","PT",[11],"khtn","Chu kì con lắc lò xo","Vật lí"],["pt-mach-kin","PT",[11],"khtn","Định luật Ôm cho toàn mạch","Vật lí"],["pt-khi","PT",[12],"khtn","Quá trình đẳng tích của khí lí tưởng","Vật lí"],["pt-phong-xa","PT",[12],"khtn","Chu kì bán rã","Vật lí"],["pt-ph","PT",[11],"khtn","pH của dung dịch axit, bazơ mạnh","Hóa học"],["pt-enthalpy","PT",[10],"khtn","Biến thiên enthalpy của phản ứng","Hóa học"],["pt-can-bang","PT",[11],"khtn","Hằng số cân bằng","Hóa học"],["pt-ctpt","PT",[11],"khtn","Lập công thức phân tử hợp chất hữu cơ","Hóa học"],["dh-dao-ham-rieng","DH",[],"toan","Đạo hàm riêng","Giải tích"],["dh-dinh-thuc","DH",[],"toan","Định thức ma trận","Đại số tuyến tính"],["dh-nhan-ma-tran","DH",[],"toan","Nhân hai ma trận","Đại số tuyến tính"],["dh-bayes","DH",[],"toan","Công thức Bayes với xét nghiệm","Xác suất"],["dh-ky-vong","DH",[],"toan","Kỳ vọng của biến ngẫu nhiên rời rạc","Xác suất"],["dh-ktc","DH",[],"toan","Khoảng tin cậy cho trung bình","Thống kê"],["dh-lai-kep","DH",[],"xahoi","Giá trị tương lai với lãi kép","Tài chính"],["dh-npv","DH",[],"xahoi","Giá trị hiện tại ròng (NPV)","Tài chính"],["dh-co-gian","DH",[],"xahoi","Độ co giãn của cầu theo giá","Kinh tế học"],["dh-nhi-phan","DH",[],"tin","Đổi hệ thập phân và hệ nhị phân","Tin học"],["dh-vong-lap","DH",[],"tin","Đếm số bước của vòng lặp","Tin học"],["sd-co-mau","SD",[],"bacsau","Cỡ mẫu ước lượng một tỉ lệ","Phương pháp nghiên cứu"],["sd-cohen-d","SD",[],"bacsau","Cỡ hiệu ứng Cohen d","Phương pháp nghiên cứu"],["sd-hoi-quy","SD",[],"bacsau","Hồi quy tuyến tính đơn","Phương pháp nghiên cứu"],["sd-z-test","SD",[],"bacsau","Kiểm định z cho trung bình","Phương pháp nghiên cứu"],["sd-chi2","SD",[],"bacsau","Kiểm định khi bình phương cho bảng 2 × 2","Phương pháp nghiên cứu"]];/*KK-CD-END*/
  function cdCua(cap, lop, nh, pm) {
    var ds = CD.filter(function (c) { return c[1] === cap && (cap === "SD" || cap === "MN" || c[3] === nh) && (!pm || c[5] === pm); }), theoLop = lop ? ds.filter(function (c) { return !c[2].length || c[2].indexOf(lop) >= 0; }) : ds;
    return (theoLop.length ? theoLop : ds).map(function (c) { return c[4]; });
  }
  function khung(b) {
    var nh = nhomMon(b.subject, b.level), cap = CAP[b.level] || "", K = NHOM[nh] || NHOM.tainang;
    var coBai = !!(cap && CO_BAI[cap] && CO_BAI[cap].indexOf(nh) >= 0), sj = String(b.subject || ""), pm = "";
    /* chỉ gắn liên kết luyện tập khi Phòng luyện có chủ đề đúng với môn của bộ sách */
    if (cap === "MN") coBai = sj.indexOf("nhận thức") >= 0;
    if (cap === "PT" && nh === "khtn") { pm = /Vật lí/i.test(sj) ? "Vật lí" : /Hóa học/i.test(sj) ? "Hóa học" : ""; if (!pm) coBai = false; }
    if (cap === "DH" && nh === "xahoi") coBai = coBai && /kinh tế|kinh doanh|tài chính|quản lí|quản trị|vận tải|du lịch/i.test(sj) && !/pháp luật|an ninh|công tác xã hội/i.test(sj);
    if (cap === "SD") coBai = coBai && /nghiên cứu|thống kê|dữ liệu|học máy|trí tuệ nhân tạo|bằng chứng|định hướng|luận án/i.test(sj);
    var lop = lopCua(b.grade);
    return { nhom: nh, tenNhom: K.ten, cap: cap, lop: lop, cd: coBai ? cdCua(cap, lop, nh, pm) : [], goc: K.goc, the: K.the.map(function (m) { return { ma: m, ten: LK[m].ten, y: LK[m].y }; }),
      /* sau đại học: Phòng luyện gom các chủ đề vào một nhóm phương pháp nghiên cứu, nên liên kết không kèm môn */
      luyen: coBai ? "/luyen-tap/?cap=" + cap + (lop ? "&lop=" + lop : "") + (cap === "SD" ? "" : "&mon=" + nh) + (pm ? "&pm=" + encodeURIComponent(pm) : "") : "" };
  }
  /* Khối hiện trên trang của từng bộ sách */
  function htmlKhung(b) {
    var k = khung(b);
    return '<div class="kk55"><div class="kk55h"><b>Khung học liệu GIA SƯ SỐ</b><span>' + esc(k.tenNhom) + '</span></div>' +
      '<div class="kk55g"><div class="kk55c"><h4>Nửa Chương trình Việt Nam</h4><ul>' + k.goc.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div>' +
      '<div class="kk55c"><h4>Nửa Phương pháp quốc tế</h4><ul>' + k.the.map(function (x) { return "<li><b>" + esc(x.ten) + ":</b> " + esc(x.y) + "</li>"; }).join("") + '</ul></div></div>' +
      (k.luyen && k.cd.length ? '<p class="kk55t"><b>Chủ đề luyện tập (' + k.cd.length + '):</b> ' + esc(k.cd.slice(0, 8).join("; ")) + (k.cd.length > 8 ? " và " + (k.cd.length - 8) + " chủ đề khác" : "") + '.</p>' : "") +
      (k.luyen ? '<a class="btn pri kk55b" href="' + esc(k.luyen) + '">Luyện tập tương tác cho bộ sách này</a>' : '<div class="note">Bài tập tương tác của nhóm môn này đang được soạn; hiện đã có cho các môn có tính toán.</div>') + '</div>';
  }
  /* Bảng dẫn chứng: chỉ gọi ở trang Quản trị */
  function htmlDanChung() {
    var dung = {}; Object.keys(LK).forEach(function (m) { LK[m].goc.forEach(function (ma) { (dung[ma] = dung[ma] || []).push(LK[m].ten); }); });
    return '<div class="kk55dc"><p><b>Cách chọn 30 nền giáo dục.</b> Lựa chọn biên tập của KK-EDU, dựa trên kết quả PISA 2022 (OECD, công bố 5/12/2023), TIMSS 2023 (IEA, công bố 4/12/2024) và các mô hình chương trình có nét riêng được trích dẫn rộng rãi. Đây không phải bảng xếp hạng. OECD tính Hồng Kông, Ma Cao, Đài Loan là các nền giáo dục riêng nên danh sách gọi là "nền giáo dục".</p>' +
      '<p><b>Nguyên tắc dùng.</b> Chỉ tham khảo ý tưởng và phương pháp; không chép lời văn, bài tập, hình ảnh hay tên thương mại của bất kì chương trình nào. Tên lăng kính và mọi bài tập là của KK-EDU.</p>' +
      '<p><b>Mức kiểm chứng.</b> Danh mục lập ngày 18/12/2026 ở mức khung (tên cơ quan, tên tài liệu, năm). Trước khi trích dẫn ra ngoài cần đối chiếu bản gốc từng tài liệu.</p>' +
      '<div class="tablewrap" tabindex="0" role="region" aria-label="Bảng 30 nền giáo dục, cuộn ngang được"><table class="tbl"><thead><tr><th>#</th><th>Nền giáo dục</th><th>Ý tưởng tham khảo</th><th>KK-EDU chuyển thành</th><th>Dẫn chứng</th></tr></thead><tbody>' +
      NEN.map(function (n, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(n.ten) + "</td><td>" + esc(n.lay) + "</td><td>" + esc((dung[n.ma] || ["Khung chung của mô hình"]).join("; ")) + "</td><td>" + esc(n.nguon) + "</td></tr>"; }).join("") +
      '</tbody></table></div>' +
      '<p><b>Căn cứ của nửa Chương trình Việt Nam.</b> Chương trình giáo dục phổ thông ban hành kèm Thông tư 32/2018/TT-BGDĐT và các văn bản sửa đổi; Chương trình giáo dục mầm non; Khung trình độ quốc gia Việt Nam (Quyết định 1982/QĐ-TTg). Văn bản quy phạm pháp luật không thuộc đối tượng bảo hộ quyền tác giả (Điều 15 Luật Sở hữu trí tuệ); sách giáo khoa thì có, nên KK-EDU không chép sách giáo khoa.</p>' +
      '<p><b>Về tác quyền.</b> Quyền tác giả bảo hộ hình thức thể hiện (lời văn, hình vẽ, mã nguồn, video), không bảo hộ ý tưởng hay phương pháp dạy. Với sản phẩm có dùng trí tuệ nhân tạo, Điều 5a Nghị định 17/2023/NĐ-CP (bổ sung bởi Nghị định 134/2026/NĐ-CP, hiệu lực 9/4/2026) nêu ba điều kiện để quyền tác giả phát sinh: con người có đóng góp đáng kể và mang tính quyết định (đưa dữ liệu đầu vào, đặt yêu cầu, đánh giá, chỉnh sửa, quyết định sản phẩm cuối); con người chịu trách nhiệm về nội dung và tính hợp pháp; việc dùng AI không xâm phạm quyền đối với dữ liệu đầu vào. Sản phẩm do AI tạo hoàn toàn thì không phát sinh quyền. Vì vậy mỗi đợt nội dung cần được tác giả rà soát, chỉnh sửa, phê duyệt, và phải lưu lại yêu cầu, bản thảo, các lần sửa (xem Hồ sơ quá trình sáng tạo của bản 4.0 và Quy tắc bản quyền học liệu GIA SƯ SỐ của bản 4.1: mỗi lô có bản nháp, biên bản duyệt và các lần sửa lưu trong kho).</p></div>';
  }

  g.KK5050 = { BAN: "4.1", NGAY: "18/12/2026", LK: LK, NEN: NEN, NHOM: NHOM, CAP: CAP, TEN_CAP: TEN_CAP, CO_BAI: CO_BAI,
    nhomMon: nhomMon, lopCua: lopCua, khung: khung, htmlKhung: htmlKhung, htmlDanChung: htmlDanChung, esc: esc };
  try { if (typeof g.kk5050Ready === "function") g.kk5050Ready(); } catch (e) {}
})(typeof window !== "undefined" ? window : globalThis);
