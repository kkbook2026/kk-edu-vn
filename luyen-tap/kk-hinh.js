/* KK-EDU GIA SƯ SỐ - bản 4.0 (18/12/2026) - HÌNH TRỰC QUAN của Phòng luyện GIA SƯ SỐ.
   Mọi hình vẽ bằng SVG hoặc bảng, tự dựng từ số liệu của bài. © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền. */
(function (g) {
  "use strict";
  var D = g.KKDE, S = D.S, H = {};
  /* Hình chứa một phần lời giải: chỉ mở khi người học bấm xem, và tính là một gợi ý. */
  var AN = { "do-thi": "Xem đồ thị", "can": "Mở Cân phương trình", "cay-tan-so": "Xem sơ đồ 10 000 người", "tia-so": "Xem tia số", "ban-ra": "Xem biểu đồ bán rã", "tang-truong": "Xem biểu đồ tăng trưởng" };
  /* Hình đỡ: hiện sẵn khi chủ đề còn mới, lùi về sau nút bấm khi người học đã khá (đi từ hình ảnh sang kí hiệu). */
  var MO = { "mang": 1, "chia-du": 1, "phan-so": 1, "thanh": 1, "thanh-phan": 1, "luoi-100": 1, "thanh-ti-le": 1, "giam-gia": 1, "hon-hop": 1, "quang-duong": 1 };
  function svg(w, h, nhan, trong) { return '<svg class="hv" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + nhan + '" style="max-width:' + w + 'px">' + trong + '</svg>'; }
  function tx(x, y, s, cls, neo) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || "hv-t") + '"' + (neo ? ' text-anchor="' + neo + '"' : "") + '>' + s + '</text>'; }
  /* mũi tên từ (x1, y1) đến (x2, y2) */
  function mt(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), L = 10, W = 4.5, f = function (v) { return v.toFixed(1); };
    return '<path d="M' + x1 + ' ' + y1 + 'L' + f(x2 - c * L) + ' ' + f(y2 - s * L) + '" class="hv-nhay"/><path d="M' + f(x2) + ' ' + f(y2) + 'L' + f(x2 - c * L + s * W) + ' ' + f(y2 - s * L - c * W) + 'L' + f(x2 - c * L - s * W) + ' ' + f(y2 - s * L + c * W) + 'Z" class="hv-dau"/>';
  }
  function buocDep(m) { var c = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000, 50000, 100000, 500000, 1000000]; for (var i = 0; i < c.length; i++) if (m / c[i] <= 5) return c[i]; return c[c.length - 1]; }
  function luoiCham(n, x0, y0, moiHang, cls, bat, r) {
    var o = "", R = r || 13, buoc = R * 2 + 10;
    for (var i = 0; i < n; i++) o += '<circle cx="' + (x0 + (i % moiHang) * buoc + R) + '" cy="' + (y0 + Math.floor(i / moiHang) * buoc + R) + '" r="' + R + '" class="' + cls + '"' + (bat != null ? ' data-i="' + (bat + i) + '" tabindex="0" role="button" aria-label="Chấm số ' + (bat + i + 1) + '"' : "") + '/>';
    return o;
  }

  /* ---------- Mầm non, Tiểu học ---------- */
  H.cham = function (s) {
    var n = s.n, them = s.them || 0, hang = Math.ceil((n + them) / 5), o = "", R = 13, buoc = 36, i;
    for (i = 0; i < n + them; i++) {
      var cx = 20 + (i % 5) * buoc + R, cy = 14 + Math.floor(i / 5) * buoc + R, cls = "hv-c hv-tap" + (i >= n ? " hv-moi" : "") + (s.tach && i < s.tach ? " hv-to" : "");
      o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="' + cls + '" data-i="' + i + '" tabindex="0" role="button" aria-label="Chấm số ' + (i + 1) + '"/>';
      if (s.bot && i >= n - s.bot) o += '<path d="M' + (cx - 9) + ' ' + (cy - 9) + 'L' + (cx + 9) + ' ' + (cy + 9) + 'M' + (cx + 9) + ' ' + (cy - 9) + 'L' + (cx - 9) + ' ' + (cy + 9) + '" class="hv-gach"/>';
    }
    return '<div class="hv-dem">' + svg(220, 28 + hang * buoc, "Các chấm tròn để đếm", o) + '<div class="hv-demso" aria-live="polite">Chạm vào từng chấm để đếm. Đã chạm: <b>0</b></div></div>';
  };
  H["hai-nhom"] = function (s) {
    var h = 30 + Math.ceil(Math.max(s.a, s.b) / 3) * 36;
    return svg(300, h, "Hai nhóm chấm tròn", '<rect x="4" y="4" width="136" height="' + (h - 8) + '" rx="12" class="hv-khung"/><rect x="160" y="4" width="136" height="' + (h - 8) + '" rx="12" class="hv-khung"/>' + luoiCham(s.a, 18, 18, 3, "hv-c") + luoiCham(s.b, 174, 18, 3, "hv-c hv-moi"));
  };
  function motHinh(k, cx, cy, r) {
    return k === 0 ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="hv-h0"/>' : k === 1 ? '<path d="M' + cx + ' ' + (cy - r) + 'L' + (cx + r) + ' ' + (cy + r * 0.8) + 'L' + (cx - r) + ' ' + (cy + r * 0.8) + 'Z" class="hv-h1"/>'
      : k === 2 ? '<rect x="' + (cx - r * 0.88) + '" y="' + (cy - r * 0.88) + '" width="' + r * 1.76 + '" height="' + r * 1.76 + '" class="hv-h2"/>' : '<rect x="' + (cx - r * 1.35) + '" y="' + (cy - r * 0.75) + '" width="' + r * 2.7 + '" height="' + r * 1.5 + '" class="hv-h3"/>';
  }
  H["day-hinh"] = function (s) {
    var o = "", n = s.ds.length, b = 38;
    s.ds.forEach(function (k, i) { o += motHinh(k, 22 + i * b, 26, 14); });
    o += '<rect x="' + (22 + n * b - 16) + '" y="10" width="32" height="32" rx="6" class="hv-hoi"/>' + tx(22 + n * b, 33, "?", "hv-t hv-dam", "middle");
    return svg(Math.max(120, 44 + n * b + 10), 52, "Dãy hình xếp theo quy luật, hình cuối cùng cần tìm", o);
  };
  H["bon-hinh"] = function () { return svg(330, 64, "Bốn hình: tròn, tam giác, vuông, chữ nhật", motHinh(0, 36, 32, 22) + motHinh(1, 112, 32, 22) + motHinh(2, 188, 32, 22) + motHinh(3, 280, 32, 22)); };
  H.mang = function (s) { return svg(30 + s.cot * 30, 24 + s.hang * 30, s.hang + " hàng, mỗi hàng " + s.cot + " chấm", luoiCham(s.hang * s.cot, 12, 10, s.cot, "hv-c", null, 10)); };
  H["chia-du"] = function (s) {
    var o = "", b = 20, du = s.N % s.d, hang = Math.ceil(s.N / s.d), i;
    for (i = 0; i < s.N; i++) o += '<circle cx="' + (16 + (i % s.d) * b) + '" cy="' + (14 + Math.floor(i / s.d) * b) + '" r="7" class="hv-c' + (i >= s.N - du ? " hv-moi" : "") + '"/>';
    return svg(Math.max(200, 24 + s.d * b + 150), 12 + hang * b, s.N + " chấm xếp thành các hàng " + s.d + " chấm", o + tx(24 + s.d * b, 20, "Mỗi hàng " + s.d + " chấm", "hv-t hv-nho") + tx(24 + s.d * b, 40, "Có mấy hàng đủ?", "hv-t hv-nho") + tx(24 + s.d * b, 60, "Còn lẻ mấy chấm?", "hv-t hv-nho"));
  };
  H["tia-so"] = function (s) {
    var diem = [s.tu], o = "", truoc = -99, thap = false; s.buoc.forEach(function (b) { if (b) diem.push(diem[diem.length - 1] + b); });
    var mn = Math.min.apply(null, diem), mx = Math.max.apply(null, diem), X = function (v) { return 30 + (v - mn) / ((mx - mn) || 1) * 400; };
    o += '<path d="M14 70H446" class="hv-truc"/>';
    diem.forEach(function (v, i) { var x = X(v), gan = i > 0 && Math.abs(x - truoc) < 28 && !thap; thap = gan; truoc = x;
      o += '<path d="M' + x + ' 62V' + (gan ? 98 : 78) + '" class="hv-truc"/>' + tx(x, gan ? 114 : 96, (i === diem.length - 1 && diem.length > 1) ? "?" : S(v), "hv-t hv-dam", "middle");
      if (i) { var a = X(diem[i - 1]), b = x; o += '<path d="M' + a + ' 60Q' + (a + b) / 2 + ' 8 ' + b + ' 60" class="hv-nhay"/>' + tx((a + b) / 2, 26, (s.buoc[i - 1] > 0 ? "+" : "-") + " " + S(Math.abs(diem[i] - diem[i - 1])), "hv-t hv-nhan", "middle"); } });
    return svg(460, 122, "Tia số với các bước nhảy", o);
  };
  H.thanh = function (s) {
    var tongPhan = 0, o = "", dv = 0, y = 12; s.ds.forEach(function (d) { tongPhan = Math.max(tongPhan, d.phan + (d.them ? 0.6 : 0)); });
    dv = Math.min(70, 300 / tongPhan);
    s.ds.forEach(function (d) {
      o += tx(8, y + 21, d.ten, "hv-t hv-dam");
      for (var i = 0; i < d.phan; i++) o += '<rect x="' + (78 + i * dv) + '" y="' + y + '" width="' + dv + '" height="32" class="hv-thanh"/>' + (s.moi && d.phan === 1 ? tx(78 + dv / 2, y + 21, S(s.moi), "hv-t", "middle") : "");
      if (d.them) o += '<rect x="' + (78 + d.phan * dv) + '" y="' + y + '" width="' + dv * 0.6 + '" height="32" class="hv-thanh hv-them"/>' + tx(78 + d.phan * dv + dv * 0.3, y + 21, S(d.them), "hv-t", "middle");
      y += 46;
    });
    var xp = 78 + tongPhan * dv + 10; o += '<path d="M' + xp + ' 12h8v' + (y - 26) + 'h-8" class="hv-ngoac"/>' + tx(xp + 14, (y - 2) / 2 + 5, s.tong ? S(s.tong) : "?", "hv-t hv-dam");
    return svg(Math.max(240, xp + 60), y, "Sơ đồ thanh so sánh các đại lượng", o);
  };
  H["thanh-phan"] = function (s) {
    var w = 320 / s.mau, o = "";
    for (var i = 0; i < s.mau; i++) o += '<rect x="' + (10 + i * w) + '" y="30" width="' + w + '" height="34" class="hv-thanh' + (i < s.tu ? " hv-to2" : "") + '"/>';
    o += '<path d="M10 22v-8h320v8" class="hv-ngoac"/>' + tx(170, 12, S(s.tong) + " m", "hv-t hv-dam", "middle") + tx(10 + s.tu * w / 2, 82, "đã bán", "hv-t hv-nhan", "middle") + tx(10 + s.tu * w + (s.mau - s.tu) * w / 2, 82, "còn lại: ?", "hv-t hv-dam", "middle");
    return svg(340, 90, "Thanh chia " + s.mau + " phần bằng nhau, " + s.tu + " phần đã bán", o);
  };
  H["phan-so"] = function (s) {
    var o = "", y = 8;
    s.ds.forEach(function (p) { var w = 300 / p[1]; for (var i = 0; i < p[1]; i++) o += '<rect x="' + (46 + i * w) + '" y="' + y + '" width="' + w + '" height="26" class="hv-thanh' + (i < p[0] ? " hv-to2" : "") + '"/>'; o += tx(22, y + 18, p[0] + "/" + p[1], "hv-t hv-dam", "middle"); y += 36; });
    return svg(356, y, "Hai thanh phân số", o);
  };
  H["luoi-100"] = function (s) {
    var o = "", i; for (i = 0; i < 100; i++) o += '<rect x="' + (10 + (i % 10) * 15) + '" y="' + (10 + Math.floor(i / 10) * 15) + '" width="15" height="15" class="hv-thanh' + (i < s.k ? " hv-to2" : "") + '"/>';
    return svg(360, 170, "Lưới 100 ô vuông, đã tô " + s.k + " ô", o + tx(176, 58, "100 ô = " + s.tong, "hv-t hv-dam") + tx(176, 82, "đã tô " + s.k + " ô = " + s.k + "%", "hv-t") + tx(176, 106, "1 ô = 1% = ?", "hv-t hv-nhan"));
  };
  H["thanh-ti-le"] = function (s) {
    var w = 300 * s.phan / s.tong;
    return svg(340, 86, "Thanh biểu diễn một phần so với cả nhóm", '<rect x="20" y="30" width="300" height="30" class="hv-thanh"/><rect x="20" y="30" width="' + w + '" height="30" class="hv-thanh hv-to2"/><path d="M20 22v-8h300v8" class="hv-ngoac"/>' + tx(170, 11, s.nhanTong, "hv-t hv-dam", "middle") + tx(20, 80, s.nhanPhan, "hv-t hv-dam"));
  };
  H["chu-nhat"] = function (s) { var w = 200, h = Math.max(50, Math.round(200 * s.b / s.a)); return svg(300, h + 44, "Hình chữ nhật dài " + s.a + ", rộng " + s.b, '<rect x="30" y="10" width="' + w + '" height="' + h + '" class="hv-thanh"/>' + tx(130, h + 30, S(s.a) + " cm", "hv-t hv-dam", "middle") + tx(238, 14 + h / 2, S(s.b) + " cm", "hv-t hv-dam")); };
  H.hop = function (s) {
    var w = 150, h = Math.round(Math.max(50, Math.min(120, 150 * s.c / s.a))), dx = Math.round(Math.max(26, Math.min(70, 75 * s.b / s.a))), dy = Math.round(dx * 0.6), x0 = 20, y0 = 14 + dy;
    var o = '<path d="M' + x0 + ' ' + y0 + 'h' + w + 'v' + h + 'h-' + w + 'Z" class="hv-thanh"/><path d="M' + x0 + ' ' + y0 + 'l' + dx + ' -' + dy + 'h' + w + 'l-' + dx + ' ' + dy + 'Z" class="hv-thanh"/><path d="M' + (x0 + w) + ' ' + y0 + 'l' + dx + ' -' + dy + 'v' + h + 'l-' + dx + ' ' + dy + 'Z" class="hv-thanh"/>' +
      tx(x0 + w / 2, y0 + h + 20, "dài " + S(s.a) + " " + s.dv, "hv-t hv-dam", "middle") + tx(x0 + w + dx + 8, y0 - dy + h / 2 + 4, "cao " + S(s.c) + " " + s.dv, "hv-t hv-dam") + tx(x0 + w + dx / 2 + 12, y0 + h - dy / 2 + 16, "rộng " + S(s.b) + " " + s.dv, "hv-t hv-dam");
    return svg(x0 + w + dx + 110, y0 + h + 30, "Hình hộp chữ nhật dài " + s.a + ", rộng " + s.b + ", cao " + s.c + " " + s.dv, o);
  };
  H["quang-duong"] = function (s) {
    return svg(360, 100, "Sơ đồ chuyển động từ A đến B", '<path d="M30 48H330" class="hv-duong"/><circle cx="30" cy="48" r="6" class="hv-diem"/><circle cx="330" cy="48" r="6" class="hv-diem"/><path d="M30 32v-8h300v8" class="hv-ngoac"/>' +
      tx(30, 72, "A", "hv-t hv-dam", "middle") + tx(330, 72, "B", "hv-t hv-dam", "middle") + tx(180, 16, "quãng đường: " + s.s, "hv-t hv-dam", "middle") + tx(180, 72, "vận tốc: " + s.v, "hv-t", "middle") + tx(180, 92, "thời gian: " + s.t, "hv-t", "middle"));
  };
  H["hoa-don"] = function (s) {
    return '<table class="hv-bang hv-hd" aria-label="Hóa đơn mua hàng"><thead><tr><th>Mặt hàng</th><th>Đơn giá (đồng)</th><th>Số lượng</th><th>Thành tiền</th></tr></thead><tbody>' + s.ds.map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + S(r[1]) + "</td><td>" + r[2] + "</td><td>?</td></tr>"; }).join("") +
      '<tr><th colspan="3">Tổng tiền hàng</th><td>?</td></tr><tr><th colspan="3">Khách đưa</th><td>' + S(s.dua) + '</td></tr><tr><th colspan="3">Trả lại</th><td>?</td></tr></tbody></table>';
  };
  /* biểu đồ cột; an = nhãn riêng trên từng cột (để giấu giá trị cần tìm), anTruc = không ghi số trên trục */
  H.cot = function (s) {
    var n = s.gt.length, m0 = Math.max.apply(null, s.gt), bu = buocDep(m0), mx = Math.ceil(m0 / bu - 1e-9) * bu, o = "", Y = function (v) { return 150 - v / mx * 130; }, i, w = Math.min(68, 284 / n), rong = Math.min(40, w * 0.62);
    for (i = 0; i * bu <= mx + 1e-9; i++) o += '<path d="M40 ' + Y(i * bu) + 'H336" class="hv-luoi"/>' + (s.anTruc ? "" : tx(34, Y(i * bu) + 4, S(D.tron(i * bu, 4)), "hv-t hv-nho", "end"));
    s.gt.forEach(function (v, k) { var x = 46 + k * w + (w - rong) / 2; o += '<rect x="' + x + '" y="' + Y(v) + '" width="' + rong + '" height="' + (150 - Y(v)) + '" class="hv-cot"/>' + tx(x + rong / 2, Y(v) - 5, s.an ? s.an[k] : S(v), "hv-t hv-dam", "middle") + tx(x + rong / 2, 168, s.nhan[k], "hv-t" + (n > 5 ? " hv-nho" : ""), "middle"); });
    return svg(340, s.truc ? 194 : 176, s.an ? "Biểu đồ cột, giá trị cần tìm đánh dấu hỏi" : "Biểu đồ cột: " + s.nhan.map(function (x, k) { return x + " " + S(s.gt[k]) + (s.dv ? " " + s.dv : ""); }).join(", "), o + '<path d="M40 150H336" class="hv-truc"/>' + (s.truc ? tx(188, 188, s.truc, "hv-t hv-nho", "middle") : ""));
  };
  H["ban-ra"] = H["tang-truong"] = H.cot;

  /* ---------- Trung học ---------- */
  H["cham-so"] = function (s) {
    var mn = Math.min.apply(null, s.ds), mx = Math.max.apply(null, s.ds), dem = {}, o = '<path d="M20 80H340" class="hv-truc"/>', X = function (v) { return 40 + (v - mn) / ((mx - mn) || 1) * 280; };
    for (var v = mn; v <= mx; v++) o += '<path d="M' + X(v) + ' 76v8" class="hv-truc"/>' + tx(X(v), 98, v, "hv-t hv-nho", "middle");
    s.ds.forEach(function (x) { dem[x] = (dem[x] || 0) + 1; o += '<circle cx="' + X(x) + '" cy="' + (80 - dem[x] * 16 + 6) + '" r="6" class="hv-c"/>'; });
    return svg(360, 104, "Biểu đồ chấm của mẫu số liệu", o);
  };
  H.bi = function (s) {
    var o = "", x = 12, hmax = 1, ten = []; s.ds.forEach(function (d) { hmax = Math.max(hmax, Math.ceil(d.n / 4)); });
    s.ds.forEach(function (d) { var cot = Math.min(d.n, 4), rong = Math.max(cot * 26, 70); for (var i = 0; i < d.n; i++) o += '<circle cx="' + (x + (i % 4) * 26 + 13) + '" cy="' + (12 + Math.floor(i / 4) * 26 + 13) + '" r="11" class="' + d.cls + '"/>'; o += tx(x + 2, 12 + hmax * 26 + 18, d.n + " " + d.ten, "hv-t hv-nho"); ten.push(d.n + " viên " + d.ten); x += rong + 26; });
    return svg(x, 12 + hmax * 26 + 28, "Hộp bi gồm " + ten.join(", "), '<rect x="2" y="2" width="' + (x - 4) + '" height="' + (12 + hmax * 26 + 24) + '" rx="12" class="hv-khung"/>' + o);
  };
  H["giam-gia"] = function (s) {
    var W = 230, w1 = W * (100 - s.k) / 100, w2 = w1 * (100 - s.m) / 100, x0 = 92;
    return svg(480, 124, "Ba thanh giá: giá gốc, sau lần giảm thứ nhất, sau lần giảm thứ hai",
      tx(6, 28, "Giá gốc", "hv-t hv-dam") + '<rect x="' + x0 + '" y="10" width="' + W + '" height="26" class="hv-thanh"/>' + tx(x0 + W + 10, 28, S(s.P) + " đồng", "hv-t") +
      tx(6, 68, "Sau lần 1", "hv-t hv-dam") + '<rect x="' + x0 + '" y="50" width="' + w1 + '" height="26" class="hv-thanh hv-to2"/><rect x="' + (x0 + w1) + '" y="50" width="' + (W - w1) + '" height="26" class="hv-thanh hv-them"/>' + tx(x0 + W + 10, 68, "giảm " + s.k + "% của giá gốc", "hv-t hv-nho") +
      tx(6, 108, "Sau lần 2", "hv-t hv-dam") + '<rect x="' + x0 + '" y="90" width="' + w2 + '" height="26" class="hv-thanh hv-to2"/><rect x="' + (x0 + w2) + '" y="90" width="' + (w1 - w2) + '" height="26" class="hv-thanh hv-them"/>' + tx(x0 + w2 / 2, 108, "?", "hv-t hv-dam", "middle") + tx(x0 + W + 10, 108, "giảm " + s.m + "% của giá lần 1", "hv-t hv-nho"));
  };
  H["hon-hop"] = function (s) {
    var W = 300, w = Math.max(30, W * s.ct / s.dd);
    return svg(340, 88, "Thanh dung dịch gồm phần chất tan và phần nước", '<rect x="20" y="30" width="' + w + '" height="30" class="hv-thanh hv-to2"/><rect x="' + (20 + w) + '" y="30" width="' + (W - w) + '" height="30" class="hv-thanh"/><path d="M20 22v-8h300v8" class="hv-ngoac"/>' +
      tx(170, 11, "dung dịch = chất tan + nước", "hv-t hv-dam", "middle") + tx(20, 80, S(s.ct) + " g chất tan", "hv-t") + tx(320, 80, S(s.dd - s.ct) + " g nước", "hv-t", "end"));
  };
  H["tam-giac"] = function (s) {
    if (s.goc) { var h = { 30: 70, 45: 120, 60: 150 }[s.goc], w = { 30: 121, 45: 120, 60: 87 }[s.goc];
      return svg(w + 120, h + 50, "Tam giác vuông: cạnh kề " + s.ke + " mét, góc " + s.goc + " độ", '<path d="M30 ' + (h + 14) + 'H' + (30 + w) + 'V14Z" class="hv-thanh"/><path d="M' + (30 + w - 12) + ' ' + (h + 14) + 'v-12h12" class="hv-truc" fill="none"/>' + tx(30 + w / 2, h + 34, S(s.ke) + " m", "hv-t hv-dam", "middle") + tx(30 + w + 8, 14 + h / 2, "?", "hv-t hv-dam") + tx(58, h + 8, s.goc + "°", "hv-t hv-nho")); }
    return svg(300, 150, "Tam giác vuông với ba cạnh", '<path d="M40 120H220V20Z" class="hv-thanh"/><path d="M208 120v-12h12" class="hv-truc" fill="none"/>' + tx(130, 140, (typeof s.b === "number" ? S(s.b) + " cm" : s.b), "hv-t hv-dam", "middle") + tx(228, 74, (typeof s.a === "number" ? S(s.a) + " cm" : s.a), "hv-t hv-dam") + tx(112, 62, (typeof s.c === "number" ? S(s.c) + " cm" : s.c), "hv-t hv-dam", "end"));
  };
  function dienTro(x, y, t) { return '<rect x="' + x + '" y="' + (y - 9) + '" width="56" height="18" class="hv-thanh"/>' + tx(x + 28, y - 14, t, "hv-t hv-nho", "middle"); }
  H.mach = function (s) {
    var o = s.nt ? '<path d="M30 30H80M136 30H190M246 30H300V110H30V30" class="hv-day"/>' + dienTro(80, 30, "R₁ = " + S(s.R1) + " Ω") + dienTro(190, 30, "R₂ = " + S(s.R2) + " Ω")
      : '<path d="M30 50H90M90 26V74M90 26H130M186 26H226M90 74H130M186 74H226M226 26V74M226 50H300V120H30V50" class="hv-day"/>' + dienTro(130, 26, "R₁ = " + S(s.R1) + " Ω") + dienTro(130, 74, "R₂ = " + S(s.R2) + " Ω");
    var yb = s.nt ? 110 : 120; o += '<rect x="146" y="' + (yb - 12) + '" width="20" height="24" class="hv-nen"/><path d="M150 ' + (yb - 11) + 'v22M162 ' + (yb - 6) + 'v12" class="hv-truc"/>' + tx(156, yb + 28, "U = " + S(s.U) + " V", "hv-t hv-dam", "middle");
    return svg(330, yb + 36, "Sơ đồ mạch điện hai điện trở mắc " + (s.nt ? "nối tiếp" : "song song"), o);
  };
  H["mach-kin"] = function (s) {
    var o = '<path d="M40 34H130M186 34H290V124H222M166 124H40V34" class="hv-day"/>' + dienTro(130, 34, "R = " + S(s.R) + " Ω") + '<rect x="166" y="110" width="56" height="28" rx="6" class="hv-thanh hv-them"/><path d="M186 113v22M198 118v12" class="hv-truc"/>' + tx(194, 156, "nguồn: E = " + S(s.E) + " V, r = " + S(s.r) + " Ω", "hv-t hv-dam", "middle") + mt(250, 22, 280, 22) + tx(240, 26, "I", "hv-t hv-dam", "end");
    return svg(330, 164, "Mạch kín gồm nguồn điện có điện trở trong và một điện trở ngoài", o);
  };
  /* mặt phẳng tọa độ: tự chọn tỉ lệ để các điểm quan trọng nằm trong hình */
  H["do-thi"] = function (s) {
    var fs = [], dung = [], pts = [[0, 0]], o = "", i, f0 = null, duong = !!s.duong, G0 = duong ? 0 : -8, G1 = duong ? 16 : 8, ox = duong ? 26 : 150, oy = duong ? 284 : 150;
    if (s.kieu === 1) f0 = function (x) { return s.a * x + s.b; }; else if (s.kieu === 2) f0 = function (x) { return s.a * x * x + s.b * x + s.c; };
    if (f0) fs.push(f0);
    (s.dt || []).forEach(function (l) { if (l[1]) fs.push(function (x) { return (l[2] - l[0] * x) / l[1]; }); else if (l[0]) dung.push(l[2] / l[0]); });
    (s.diem || []).concat(s.vt || [], s.doan || [], s.giao ? [s.giao] : []).forEach(function (p) { pts.push(p); });
    if (s.kieu === 1) { pts.push([0, s.b]); if (s.a && !s.mien) pts.push([-s.b / s.a, 0]); }
    if (s.kieu === 2) { var xd = -s.b / (2 * s.a), de = s.b * s.b - 4 * s.a * s.c; pts.push([xd, f0(xd)], [0, s.c]); if (de >= 0) pts.push([(-s.b - Math.sqrt(de)) / (2 * s.a), 0], [(-s.b + Math.sqrt(de)) / (2 * s.a), 0]); }
    if (s.mien) pts.push([s.mien[0], f0(s.mien[0])], [s.mien[1], f0(s.mien[1])]);
    var mxX = 0, mxY = 0, bac = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], kx = 1, ky = 1; pts.forEach(function (p) { mxX = Math.max(mxX, Math.abs(p[0])); mxY = Math.max(mxY, Math.abs(p[1])); });
    for (i = 0; i < bac.length; i++) { kx = bac[i]; if (mxX <= G1 * kx * 0.96) break; }
    for (i = 0; i < bac.length; i++) { ky = bac[i]; if (mxY <= G1 * ky * 0.96) break; }
    var X = function (x) { return ox + x / kx * 17; }, Y = function (y) { return oy - y / ky * 17; }, gx = function (c) { return ox + c * 17; }, gy = function (c) { return oy - c * 17; }, f1 = function (v) { return v.toFixed(1); };
    for (i = G0; i <= G1; i++) o += '<path d="M' + gx(i) + ' ' + gy(G0) + 'V' + gy(G1) + 'M' + gx(G0) + ' ' + gy(i) + 'H' + gx(G1) + '" class="hv-luoi"/>';
    o += '<path d="M' + gx(G0) + ' ' + gy(0) + 'H' + gx(G1) + 'M' + gx(0) + ' ' + gy(G0) + 'V' + gy(G1) + '" class="hv-truc"/>' + tx(gx(G1) - 2, gy(0) - 6, s.tx || "x", "hv-t hv-nho", "end") + tx(gx(0) + 6, gy(G1) + 10, s.ty || "y", "hv-t hv-nho");
    for (i = G0; i <= G1; i += 2) if (i) o += tx(gx(i), gy(0) + 13, S(i * kx), "hv-t hv-rat-nho", "middle") + tx(gx(0) - 5, gy(i) + 4, S(i * ky), "hv-t hv-rat-nho", "end");
    if (s.mien && f0) { var d0 = "M" + f1(X(s.mien[0])) + " " + f1(Y(0)), n = 24; for (i = 0; i <= n; i++) { var xm = s.mien[0] + (s.mien[1] - s.mien[0]) * i / n; d0 += "L" + f1(X(xm)) + " " + f1(Y(Math.max(G0 * ky, Math.min(G1 * ky, f0(xm))))); } o += '<path d="' + d0 + 'L' + f1(X(s.mien[1])) + ' ' + f1(Y(0)) + 'Z" class="hv-mien"/>'; }
    fs.forEach(function (f, k) { var d = "", ve = false; for (var c = G0; c <= G1 + 0.001; c += 0.1) { var y = f(c * kx) / ky; if (y < G0 - 0.01 || y > G1 + 0.01) { ve = false; continue; } d += (ve ? "L" : "M") + f1(gx(c)) + " " + f1(gy(y)); ve = true; } if (d) o += '<path d="' + d + '" class="hv-duong' + (k ? " hv-day2" : "") + '"/>'; });
    dung.forEach(function (x) { if (Math.abs(x / kx) <= G1) o += '<path d="M' + f1(X(x)) + ' ' + gy(G0) + 'V' + gy(G1) + '" class="hv-duong hv-day2"/>'; });
    if (s.doan) { var A = s.doan[0], B = s.doan[1]; o += '<path d="M' + f1(X(A[0])) + ' ' + f1(Y(A[1])) + 'H' + f1(X(B[0])) + 'V' + f1(Y(B[1])) + '" class="hv-hoi"/><path d="M' + f1(X(A[0])) + ' ' + f1(Y(A[1])) + 'L' + f1(X(B[0])) + ' ' + f1(Y(B[1])) + '" class="hv-duong"/>'; s.diem = s.doan; }
    (s.vt || []).forEach(function (p, k) { o += mt(X(0), Y(0), X(p[0]), Y(p[1])) + tx(X(p[0]) + (p[0] < 0 ? -8 : 8), Y(p[1]) + (p[1] < 0 ? 14 : -6), "ab".charAt(k), "hv-t hv-dam", p[0] < 0 ? "end" : "start"); });
    (s.diem || []).forEach(function (p, k) { o += '<circle cx="' + f1(X(p[0])) + '" cy="' + f1(Y(p[1])) + '" r="4.5" class="hv-diem"/>' + tx(X(p[0]) + 7, Y(p[1]) - 7, "AB".charAt(k), "hv-t hv-dam"); });
    return svg(duong ? 310 : 300, duong ? 304 : 300, s.vt ? "Hai vectơ vẽ từ gốc tọa độ" : s.doan ? "Đoạn thẳng AB trên mặt phẳng tọa độ" : s.dt ? "Đồ thị hai đường thẳng của hệ phương trình" : "Đồ thị hàm số trên mặt phẳng tọa độ", o);
  };
  H["nem-ngang"] = function (s) {
    var o = '<path d="M6 170H344" class="hv-truc"/><path d="M6 170V30H86V170" class="hv-thanh"/>' + tx(46, 104, "h = " + S(s.h) + " m", "hv-t hv-dam", "middle");
    if (s.ngang) o += '<path d="M86 30Q198 30 310 170" class="hv-duong hv-day2"/>' + mt(86, 30, 142, 30) + tx(116, 20, "v₀ = " + S(s.v0) + " m/s", "hv-t hv-nho", "middle") + '<path d="M86 180v6h224v-6" class="hv-ngoac"/>' + tx(198, 204, "tầm xa L = ?", "hv-t hv-dam", "middle") + '<circle cx="86" cy="30" r="6" class="hv-diem"/>';
    else o += '<path d="M130 36V150" class="hv-duong hv-day2"/>' + mt(130, 140, 130, 168) + tx(142, 104, "thời gian rơi t = ?", "hv-t hv-dam") + '<circle cx="130" cy="30" r="6" class="hv-diem"/>';
    return svg(350, s.ngang ? 212 : 182, s.ngang ? "Vật ném ngang từ độ cao h, rơi theo đường cong xuống đất" : "Vật rơi tự do từ độ cao h", o);
  };
  H.luc = function (s) {
    return svg(350, 196, "Vật trên mặt sàn nằm ngang chịu lực kéo, lực ma sát, trọng lực và phản lực",
      '<path d="M10 128H340" class="hv-truc"/><rect x="130" y="78" width="90" height="50" class="hv-thanh"/>' + tx(175, 108, "m = " + S(s.m) + " kg", "hv-t hv-dam", "middle") +
      mt(220, 103, 304, 103) + tx(262, 94, "F = " + S(s.F) + " N", "hv-t hv-nho", "middle") + mt(130, 120, 62, 120) + tx(96, 112, "F ma sát", "hv-t hv-nho", "middle") +
      mt(175, 78, 175, 26) + tx(184, 38, "N", "hv-t hv-nho") + mt(175, 128, 175, 180) + tx(184, 172, "P = mg", "hv-t hv-nho") + tx(10, 150, "hệ số ma sát " + S(s.mu), "hv-t hv-nho"));
  };
  H["thang-ph"] = function () {
    var o = "", X = function (v) { return 20 + v * 22; };
    o += '<rect x="' + X(0) + '" y="26" width="' + (X(7) - X(0)) + '" height="22" class="hv-thanh hv-to2"/><rect x="' + X(7) + '" y="26" width="' + (X(14) - X(7)) + '" height="22" class="hv-thanh"/>';
    for (var i = 0; i <= 14; i++) o += '<path d="M' + X(i) + ' 48v6" class="hv-truc"/>' + tx(X(i), 68, i, "hv-t hv-nho", "middle");
    return svg(348, 96, "Thang pH từ 0 đến 14: dưới 7 là axit, bằng 7 là trung tính, trên 7 là bazơ", o + tx(X(3.5), 42, "axit", "hv-t hv-dam", "middle") + tx(X(10.5), 42, "bazơ", "hv-t hv-dam", "middle") + tx(X(7), 18, "trung tính", "hv-t hv-nho", "middle") + tx(X(7), 88, "pH tăng 1 đơn vị thì nồng độ H⁺ giảm 10 lần", "hv-t hv-nho", "middle"));
  };

  /* ---------- Đại học, sau đại học ---------- */
  H["ma-tran"] = function (s) {
    return '<div class="hv-mt">' + s.ds.map(function (a) { return '<span class="hv-mtt">' + a.ten + ' =</span><table class="hv-mtb" aria-label="Ma trận ' + a.ten + '"><tbody>' + a.m.map(function (r) { return "<tr>" + r.map(function (v) { return "<td>" + S(v) + "</td>"; }).join("") + "</tr>"; }).join("") + '</tbody></table>'; }).join("") + '</div>';
  };
  H.bang = function (s) {
    var m = s.m, r1 = m[0][0] + m[0][1], r2 = m[1][0] + m[1][1];
    return '<table class="hv-bang" aria-label="Bảng 2 nhân 2 có tổng hàng và tổng cột"><thead><tr><th></th><th>Cột 1</th><th>Cột 2</th><th>Tổng</th></tr></thead><tbody><tr><th>Hàng 1</th><td>' + m[0][0] + '</td><td>' + m[0][1] + '</td><td>' + r1 + '</td></tr><tr><th>Hàng 2</th><td>' + m[1][0] + '</td><td>' + m[1][1] + '</td><td>' + r2 + '</td></tr><tr><th>Tổng</th><td>' + (m[0][0] + m[1][0]) + '</td><td>' + (m[0][1] + m[1][1]) + '</td><td>' + (r1 + r2) + '</td></tr></tbody></table>';
  };
  H["vi-tri"] = function (s) {
    var bit = s.n.toString(2), n = s.xuoi ? 8 : bit.length, h = "", gt = "", o = "", i;
    for (i = n - 1; i >= 0; i--) { h += "<th>2<sup>" + i + "</sup></th>"; gt += "<td>" + Math.pow(2, i) + "</td>"; o += "<td>" + (s.xuoi ? "?" : bit.charAt(n - 1 - i)) + "</td>"; }
    return '<table class="hv-bang hv-vt" aria-label="Bảng giá trị vị trí của hệ nhị phân"><thead><tr><th>Vị trí</th>' + h + '</tr></thead><tbody><tr><th>Giá trị</th>' + gt + '</tr><tr><th>Chữ số</th>' + o + '</tr></tbody></table>';
  };
  H["tan-xa"] = function (s) {
    var mn = Math.min.apply(null, s.ys), mx = Math.max.apply(null, s.ys), o = '<path d="M40 10V150H300" class="hv-truc"/>', X = function (x) { return 40 + x * 48; }, Y = function (y) { return 140 - (y - mn) / ((mx - mn) || 1) * 120; };
    s.xs.forEach(function (x, i) { o += '<circle cx="' + X(x) + '" cy="' + Y(s.ys[i]) + '" r="5" class="hv-diem"/>' + tx(X(x), 166, x, "hv-t hv-nho", "middle") + tx(X(x) + 8, Y(s.ys[i]) - 6, S(s.ys[i]), "hv-t hv-rat-nho"); });
    return svg(310, 172, "Biểu đồ tán xạ của 5 quan sát", o + tx(300, 166, "x", "hv-t hv-nho", "end") + tx(46, 16, "y", "hv-t hv-nho"));
  };
  H["cay-tan-so"] = function (s) {
    var cb = s.p * 100, kb = 10000 - cb, td = s.p * s.se, ag = cb - td, gd = (100 - s.p) * (100 - s.sp), at = kb - gd;
    var hop = function (x, y, w, a, b, cls) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="8" class="hv-thanh ' + (cls || "") + '"/>' + tx(x + w / 2, y + 17, a, "hv-t hv-dam", "middle") + tx(x + w / 2, y + 33, b, "hv-t hv-nho", "middle"); };
    return svg(440, 200, "Sơ đồ tần số tự nhiên cho 10 000 người", '<path d="M220 46L110 76M220 46L330 76M110 116L60 146M110 116L165 146M330 116L275 146M330 116L385 146" class="hv-day"/>' + hop(150, 6, 140, S(10000), "người") + hop(50, 76, 120, S(cb), "có bệnh") + hop(270, 76, 120, S(kb), "không có bệnh") + hop(8, 146, 100, S(td), "dương tính", "hv-to2") + hop(116, 146, 100, S(ag), "âm tính") + hop(224, 146, 100, S(gd), "dương tính", "hv-to2") + hop(332, 146, 100, S(at), "âm tính"));
  };
  H["dong-tien"] = function (s) {
    var mx = Math.max(s.C0, s.CF), hd = Math.round(s.C0 / mx * 60), hu = Math.round(s.CF / mx * 60), yt = 86, o = '<path d="M24 ' + yt + 'H336" class="hv-truc"/>', i;
    o += '<rect x="44" y="' + yt + '" width="40" height="' + hd + '" class="hv-cot hv-am"/>' + tx(64, yt + hd + 16, "-" + S(s.C0), "hv-t hv-dam", "middle") + tx(64, yt - 6, "Năm 0", "hv-t hv-nho", "middle");
    for (i = 1; i <= s.n; i++) { var x = 44 + i * 78; o += '<rect x="' + x + '" y="' + (yt - hu) + '" width="40" height="' + hu + '" class="hv-cot"/>' + tx(x + 20, yt - hu - 6, "+" + S(s.CF), "hv-t hv-dam", "middle") + tx(x + 20, yt + 16, "Năm " + i, "hv-t hv-nho", "middle"); }
    return svg(340, yt + hd + 26, "Dòng tiền của dự án theo năm, đơn vị triệu đồng: năm 0 chi " + s.C0 + ", các năm sau thu " + s.CF, o);
  };
  function chuong(cx, sd, yb, h, tu, den) { var d = "", f = function (v) { return v.toFixed(1); }; for (var z = tu; z <= den + 0.001; z += 0.1) d += (d ? "L" : "M") + f(cx + z * sd) + " " + f(yb - h * Math.exp(-z * z / 2)); return d; }
  H.chuong = function (s) {
    var yb = 118, sd = 38, o, f = function (v) { return v.toFixed(1); };
    if (s.hai) { /* hai nhóm cùng độ lệch chuẩn gộp: khoảng cách hai đỉnh tính theo số độ lệch chuẩn */
      var dz = Math.max(-3, Math.min(3, (s.M1 - s.M2) / s.s)), c2 = 150, c1 = c2 + dz * sd, W = Math.max(c1, c2) + 140;
      o = '<path d="M10 ' + yb + 'H' + f(W - 6) + '" class="hv-truc"/><path d="' + chuong(c2, sd, yb, 88, -3.2, 3.2) + '" class="hv-duong hv-day2"/><path d="' + chuong(c1, sd, yb, 88, -3.2, 3.2) + '" class="hv-duong"/>' +
        '<path d="M' + c2 + ' ' + yb + 'v6M' + f(c1) + ' ' + yb + 'v6" class="hv-truc"/>' + tx(dz >= 0 ? c2 - 6 : c2 + 6, yb + 20, S(s.M2), "hv-t hv-nho", dz >= 0 ? "end" : "start") + tx(dz >= 0 ? c1 + 6 : c1 - 6, yb + 20, S(s.M1), "hv-t hv-nho", dz >= 0 ? "start" : "end") +
        tx(dz >= 0 ? c2 - 30 : c2 + 30, 22, "đối chứng", "hv-t hv-nho", dz >= 0 ? "end" : "start") + tx(dz >= 0 ? c1 + 30 : c1 - 30, 22, "thực nghiệm", "hv-t hv-dam", dz >= 0 ? "start" : "end");
      return svg(W, 146, "Hai đường phân phối của nhóm đối chứng và nhóm thực nghiệm, lệch nhau một khoảng", o);
    }
    var cx = 170, z0 = 1.96, duoi = function (a, b) { return '<path d="' + chuong(cx, sd, yb, 88, a, b) + 'L' + f(cx + b * sd) + ' ' + yb + 'L' + f(cx + a * sd) + ' ' + yb + 'Z" class="hv-mien"/>'; };
    o = duoi(-3.2, -z0) + duoi(z0, 3.2) + '<path d="M20 ' + yb + 'H320" class="hv-truc"/><path d="' + chuong(cx, sd, yb, 88, -3.2, 3.2) + '" class="hv-duong"/>';
    [[-z0, "-1,96"], [0, "0"], [z0, "1,96"]].forEach(function (p) { o += '<path d="M' + f(cx + p[0] * sd) + ' ' + yb + 'v6" class="hv-truc"/>' + tx(cx + p[0] * sd, yb + 20, p[1], "hv-t hv-nho", "middle"); });
    return svg(340, 162, "Phân phối chuẩn tắc: hai đuôi ngoài -1,96 và 1,96 là miền bác bỏ ở mức ý nghĩa 5%", o + tx(52, 74, "bác bỏ H₀", "hv-t hv-nho", "middle") + tx(288, 74, "bác bỏ H₀", "hv-t hv-nho", "middle") + tx(cx, 154, "z nằm giữa hai mốc: chưa đủ cơ sở bác bỏ H₀", "hv-t hv-nho", "middle"));
  };
  /* Cân phương trình: người học chọn phép biến đổi cho cả hai vế, máy cập nhật phương trình */
  H.can = function (s) { return '<div class="hv-can" data-a="' + s.a + '" data-b="' + s.b + '" data-c="' + s.c + '" data-d="' + s.d + '"><div class="hv-can-pt" aria-live="polite"></div><div class="hv-can-nut"></div><ol class="hv-can-ls"></ol></div>'; };
  function vePT(a, b, c, d) {
    var ve = function (hx, k) { var p = []; if (hx) p.push((hx === 1 ? "" : hx === -1 ? "-" : S(hx)) + "x"); if (k || !hx) p.push(p.length ? (k < 0 ? "- " + S(-k) : "+ " + S(k)) : S(k)); return p.join(" "); };
    return ve(a, b) + " = " + ve(c, d);
  }
  function ganCan(el, bao) {
    var st = { a: +el.dataset.a, b: +el.dataset.b, c: +el.dataset.c, d: +el.dataset.d }, pt = el.querySelector(".hv-can-pt"), nut = el.querySelector(".hv-can-nut"), ls = el.querySelector(".hv-can-ls");
    function ve() {
      pt.textContent = vePT(st.a, st.b, st.c, st.d); nut.innerHTML = "";
      var ds = [];
      if (st.c) ds.push([(st.c > 0 ? "Trừ " + (st.c === 1 ? "" : S(st.c)) + "x ở cả hai vế" : "Cộng " + (st.c === -1 ? "" : S(-st.c)) + "x vào cả hai vế"), function () { st.a -= st.c; st.c = 0; }]);
      if (st.b) ds.push([(st.b > 0 ? "Trừ " + S(st.b) + " ở cả hai vế" : "Cộng " + S(-st.b) + " vào cả hai vế"), function () { st.d -= st.b; st.b = 0; }]);
      if (!st.c && !st.b && st.a !== 1 && st.a !== 0) ds.push(["Chia cả hai vế cho " + (st.a < 0 ? "(" + S(st.a) + ")" : S(st.a)), function () { st.d = D.tron(st.d / st.a, 6); st.a = 1; }]);
      ds.forEach(function (x) { var b = document.createElement("button"); b.type = "button"; b.className = "nut nho"; b.textContent = x[0]; b.onclick = function () { x[1](); var li = document.createElement("li"); li.textContent = x[0] + ": " + vePT(st.a, st.b, st.c, st.d); ls.appendChild(li); ve(); if (bao) bao(); }; nut.appendChild(b); });
      if (!ds.length) { var e = document.createElement("span"); e.className = "hv-can-xong"; e.textContent = "Hai vế đã cân bằng ở dạng gọn nhất. Nhập giá trị của x vào ô trả lời."; nut.appendChild(e); }
    }
    ve();
  }
  /* bảng đếm nguyên tử cho bài cân bằng phương trình hóa học: hs = mảng hệ số hiện tại */
  H.pthh = function (s, hs) {
    hs = hs || s.ve.concat(s.ph).map(function () { return 1; });
    var nv = s.ve.length, tv = {}, tp = {}, nt = [];
    s.ve.forEach(function (x, i) { for (var k in x[1]) { tv[k] = (tv[k] || 0) + hs[i] * x[1][k]; if (nt.indexOf(k) < 0) nt.push(k); } });
    s.ph.forEach(function (x, i) { for (var k in x[1]) { tp[k] = (tp[k] || 0) + hs[nv + i] * x[1][k]; if (nt.indexOf(k) < 0) nt.push(k); } });
    return '<table class="hv-bang hv-pthh" aria-label="Bảng đếm số nguyên tử ở hai vế"><thead><tr><th>Nguyên tố</th><th>Vế trái</th><th>Vế phải</th><th>So sánh</th></tr></thead><tbody>' + nt.map(function (k) { var ok = (tv[k] || 0) === (tp[k] || 0); return '<tr class="' + (ok ? "ok" : "lech") + '"><th>' + k + '</th><td>' + (tv[k] || 0) + '</td><td>' + (tp[k] || 0) + '</td><td>' + (ok ? "bằng nhau" : "chưa bằng") + '</td></tr>'; }).join("") + '</tbody></table>';
  };

  /* ---------- Hình dựng từ tham số của bài, cho các chủ đề mà bộ sinh chưa kèm hình ---------- */
  var TU = {
    "th-chia-du": function (t) { return { loai: "chia-du", N: t.N, d: t.d }; },
    "th-phan-tram": function (t) { return t.kieu === 1 ? { loai: "luoi-100", k: t.k, tong: t.n + " học sinh" } : { loai: "thanh-ti-le", tong: t.n, phan: t.m, nhanTong: "cả lớp: " + t.n + " bạn = 100%", nhanPhan: t.m + " bạn = ?%" }; },
    "th-trung-binh": function (t) { return { loai: "cot", gt: t.ds, nhan: t.ds.map(function (_, i) { return "Ngày " + (i + 1); }), dv: "trang" }; },
    "th-chuyen-dong": function (t) { return { loai: "quang-duong", s: t.hoi === "s" ? "?" : S(t.v * t.t) + " km", v: t.hoi === "v" ? "?" : S(t.v) + " km/giờ", t: t.hoi === "t" ? "?" : S(t.t) + " giờ" }; },
    "th-the-tich": function (t) { return { loai: "hop", a: t.a, b: t.b, c: t.c, dv: "dm" }; },
    "th-mua-hang": function (t) { return t.hang ? { loai: "hoa-don", ds: [[t.hang[0], t.p, t.a], [t.hang[1], t.q, t.b]], dua: t.T } : null; },
    "cs-he-pt": function (t) { var dd = t.a1 * t.b2 - t.a2 * t.b1; return { loai: "do-thi", dt: [[t.a1, t.b1, t.c1], [t.a2, t.b2, t.c2]], giao: dd ? [(t.c1 * t.b2 - t.c2 * t.b1) / dd, (t.a1 * t.c2 - t.a2 * t.c1) / dd] : null }; },
    "cs-xac-suat": function (t) { return { loai: "bi", ds: [{ n: t.d, ten: "đỏ", cls: "hv-bi-do" }, { n: t.x, ten: "xanh", cls: "hv-c" }, { n: t.v, ten: "vàng", cls: "hv-moi" }] }; },
    "cs-giam-gia": function (t) { return { loai: "giam-gia", P: t.P, k: t.k, m: t.m }; },
    "cs-nong-do": function (t) { return { loai: "hon-hop", ct: t.ct, dd: t.dd }; },
    "cs-toc-do": function (t) { return { loai: "quang-duong", s: S(t.s) + " m", v: "? (tính theo km/h)", t: S(t.t) + " s" }; },
    "pt-bdd": function (t) { return { loai: "do-thi", kieu: 1, a: t.a, b: t.v0, mien: [0, t.t], duong: true, tx: "t (s)", ty: "v (m/s)" }; },
    "pt-tich-phan": function (t) { return t.kieu === 2 ? { loai: "do-thi", kieu: 2, a: t.m, b: 0, c: 0, mien: [0, t.k], duong: true } : null; },
    "pt-nem-ngang": function (t) { return { loai: "nem-ngang", h: t.h, v0: t.v0, ngang: t.v0 != null }; },
    "pt-newton": function (t) { return { loai: "luc", m: t.m, F: t.F, mu: t.mu }; },
    "pt-mach-kin": function (t) { return { loai: "mach-kin", E: t.E, r: t.r, R: t.R }; },
    "pt-phong-xa": function (t) { var gt = [], nh = [], an = []; for (var i = 0; i <= t.k; i++) { gt.push(t.m0 / Math.pow(2, i)); nh.push(i === 0 ? "0" : (i === 1 ? "" : i) + "T"); an.push(i === 0 ? S(t.m0) + " g" : i === t.k ? "?" : ""); } return { loai: "ban-ra", gt: gt, nhan: nh, an: an, anTruc: true, truc: "thời gian (T là một chu kì bán rã)" }; },
    "pt-ph": function () { return { loai: "thang-ph" }; },
    "pt-vecto": function (t) { return t.kieu === 1 ? { loai: "do-thi", vt: [[t.x1, t.y1], [t.x2, t.y2]] } : { loai: "do-thi", doan: [[t.ax, t.ay], [t.bx, t.by]] }; },
    "dh-ky-vong": function (t) { return { loai: "cot", gt: t.p, nhan: t.x.map(function (v) { return S(v); }), dv: "", truc: "giá trị của X (chiều cao cột là xác suất)" }; },
    "dh-lai-kep": function (t) { var gt = [], nh = [], an = []; for (var i = 0; i <= t.n; i++) { gt.push(t.PV * Math.pow(1 + t.r / 100, i)); nh.push(String(i)); an.push(i === 0 ? S(t.PV) : i === t.n ? "?" : ""); } return { loai: "tang-truong", gt: gt, nhan: nh, an: an, anTruc: true, truc: "năm (số dư tính bằng triệu đồng)" }; },
    "dh-npv": function (t) { return { loai: "dong-tien", C0: t.C0, CF: t.CF, n: 3 }; },
    "dh-nhi-phan": function (t) { return { loai: "vi-tri", n: t.n, xuoi: t.xuoi }; },
    "sd-cohen-d": function (t) { return { loai: "chuong", hai: true, M1: t.M1, M2: t.M2, s: Math.sqrt((t.s[0] * t.s[0] + t.s[1] * t.s[1]) / 2) }; },
    "sd-z-test": function () { return { loai: "chuong" }; }
  };

  g.KKHINH = { AN: AN, MO: MO,
    ve: function (s, phu) { return s && H[s.loai] ? H[s.loai](s, phu) : ""; },
    /* hình của một bài: hình bộ sinh đã kèm, nếu chưa có thì dựng từ tham số */
    tuTs: function (id, ts) { try { return TU[id] && ts ? TU[id](ts) : null; } catch (e) { return null; } },
    soChuDeCoHinh: function () { return Object.keys(TU).length; },
    /* gắn hành vi sau khi đưa HTML vào trang; bao() được gọi khi người học dùng công cụ có tính trợ giúp */
    gan: function (goc, bao) {
      var dem = goc.querySelector(".hv-dem");
      if (dem) { var so = dem.querySelector(".hv-demso b"), bat = function (c) { c.classList.toggle("dem"); so.textContent = dem.querySelectorAll(".hv-tap.dem").length; };
        dem.querySelectorAll(".hv-tap").forEach(function (c) { c.addEventListener("click", function () { bat(c); }); c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bat(c); } }); }); }
      var can = goc.querySelector(".hv-can"); if (can && !can.dataset.xong) { can.dataset.xong = "1"; ganCan(can, bao); }
    } };
})(typeof window !== "undefined" ? window : globalThis);
