/* KK-EDU GIA SƯ SỐ - bản 4.0 (18/12/2026) - BỘ SINH BÀI TẬP của Phòng luyện GIA SƯ SỐ.
   Mọi đề bài, gợi ý, lời giải và lời chẩn đoán lỗi trong tệp này do KK-EDU tự soạn. © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền.
   Mỗi chủ đề: id, cap (MN TH CS PT DH SD), lop, mon (nhóm môn), pm (phân môn), ten, yc (điều cần làm được), lk (lăng kính riêng nếu có), tao(r) trả về một bài. */
(function (g) {
  "use strict";
  var DS = [];
  function T(o) { DS.push(o); }

  /* ---------- công cụ ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    function n() { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    return { n: n, int: function (lo, hi) { return lo + Math.floor(n() * (hi - lo + 1)); }, pick: function (arr) { return arr[Math.floor(n() * arr.length)]; }, bool: function (p) { return n() < (p == null ? 0.5 : p); },
      xao: function (arr) { var b = arr.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(n() * (i + 1)); var x = b[i]; b[i] = b[j]; b[j] = x; } return b; } };
  }
  /* sat(x, dp): x nằm sát điểm giữa khi làm tròn dp chữ số (dễ gây tranh cãi 5 lên hay xuống) thì bỏ, sinh số khác */
  function sat(x, dp) { var y = Math.abs(x) * Math.pow(10, dp); return Math.abs(y - Math.floor(y) - 0.5) < 0.02; }
  function tron(x, dp) { var k = Math.pow(10, dp == null ? 6 : dp); return Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * k) / k; }
  /* số viết kiểu Việt Nam: dấu phẩy thập phân, nhóm ba chữ số bằng khoảng cách khi từ 5 chữ số */
  function S(x, dp) {
    if (typeof x !== "number" || !isFinite(x)) return String(x);
    var s = dp != null ? tron(x, dp).toFixed(dp) : String(tron(x, 6));
    var am = s.charAt(0) === "-"; if (am) s = s.slice(1);
    var p = s.split("."), a = p[0];
    if (a.length > 4) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    return (am ? "-" : "") + a + (p[1] ? "," + p[1] : "");
  }
  function ngoac(x) { return x < 0 ? "(" + S(x) + ")" : S(x); }             /* số âm đặt trong ngoặc */
  function dau(x) { return x < 0 ? "- " + S(-x) : "+ " + S(x); }            /* "+ 3" hoặc "- 3" */
  function hs1(k) { return k === 1 ? "" : k === -1 ? "-" : S(k); }           /* hệ số đứng đầu: 1x viết là x, -1x viết là -x */
  function hsd(k) { return (k < 0 ? "- " : "+ ") + (Math.abs(k) === 1 ? "" : S(Math.abs(k))); } /* hệ số đứng sau: "+ 3", "- " (khi là -1) */
  function ucln(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function bcnn(a, b) { return a / ucln(a, b) * b; }
  function ps(tu, mau) { if (mau < 0) { tu = -tu; mau = -mau; } var k = ucln(tu, mau); return { tu: tu / k, mau: mau / k }; }
  function PS(tu, mau) { return mau === 1 ? S(tu) : '<span class="ps"><span>' + S(tu) + '</span><span>' + S(mau) + '</span></span>'; }
  function PSo(p) { return PS(p.tu, p.mau); }
  function mu(a, n) { return a + "<sup>" + n + "</sup>"; }
  function ptnt(n) { var r = [], d = 2; while (n > 1) { var c = 0; while (n % d === 0) { n /= d; c++; } if (c) r.push(c > 1 ? mu(d, c) : String(d)); d++; } return r.join(" × "); }
  function C2(n) { return n * (n - 1) / 2; }
  var TEN = ["An", "Bình", "Chi", "Dũng", "Hà", "Khoa", "Lan", "Minh", "Nam", "Phương", "Quân", "Thảo", "Vy"];
  function hai(r) { var a = r.pick(TEN), b = r.pick(TEN); while (b === a) b = r.pick(TEN); return [a, b]; }
  var PH = "Người lớn: để con tự chạm, tự đếm và tự nói kết quả. Chưa vội sửa khi con sai, hãy hỏi lại \"Con đếm lại cho mẹ xem nào\".";

  /* =================== MẦM NON =================== */
  T({ id: "mn-dem", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Đếm đến 10", yc: "Đếm đúng số lượng trong phạm vi 10.", tao: function (r) {
    var n = r.int(3, 10), ds = []; for (var i = 1; i <= n; i++) ds.push(i);
    return { de: "Con hãy đếm xem có bao nhiêu chấm tròn.", kieu: "so", dap: n, ph: PH, hinh: { loai: "cham", n: n }, ts: { n: n },
      goi: ["Chạm vào từng chấm và đếm to: một, hai, ba...", "Mỗi chấm chỉ đếm một lần. Chấm nào đếm rồi sẽ đổi màu.", "Đếm lần lượt từ trái sang phải, hết hàng trên mới xuống hàng dưới. Số cuối cùng con đọc là kết quả."],
      giai: ["Đếm lần lượt từng chấm: " + ds.join(", ") + ".", "Có " + n + " chấm tròn."],
      sai: [{ v: n - 1, vi: "Con đếm sót một chấm. Hãy chạm vào từng chấm khi đếm." }, { v: n + 1, vi: "Có một chấm con đếm hai lần. Chấm nào đếm rồi thì không đếm lại." }] };
  } });
  T({ id: "mn-so-sanh", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Nhiều hơn, ít hơn", yc: "So sánh số lượng hai nhóm trong phạm vi 10.", tao: function (r) {
    var a = r.int(1, 9), b = r.int(1, 9); while (b === a) b = r.int(1, 9);
    return { de: "Nhóm nào có nhiều chấm hơn?", kieu: "chon", chon: ["Nhóm bên trái", "Nhóm bên phải"], dap: a > b ? 0 : 1, ph: PH, hinh: { loai: "hai-nhom", a: a, b: b }, ts: { a: a, b: b },
      goi: ["Đếm số chấm ở từng nhóm.", "Nối mỗi chấm bên trái với một chấm bên phải. Nhóm nào còn thừa chấm là nhóm nhiều hơn.", "Bên trái có " + a + " chấm, bên phải có " + b + " chấm."],
      giai: ["Bên trái có " + a + " chấm, bên phải có " + b + " chấm.", Math.max(a, b) + " lớn hơn " + Math.min(a, b) + " nên nhóm bên " + (a > b ? "trái" : "phải") + " nhiều hơn."], sai: [] };
  } });
  T({ id: "mn-them-bot", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Thêm và bớt trong phạm vi 10", yc: "Gộp thêm hoặc bớt đi và nói được kết quả.", tao: function (r) {
    var vat = r.pick(["quả táo", "cái kẹo", "bông hoa", "con cá", "quả bóng"]), them = r.bool(), a, b;
    if (them) { a = r.int(2, 7); b = r.int(1, 10 - a); } else { a = r.int(3, 9); b = r.int(1, a - 1); }
    var d = them ? a + b : a - b;
    return { de: "Có " + a + " " + vat + ". " + (them ? "Mẹ cho thêm " : "Bạn lấy đi ") + b + " " + vat + ". Bây giờ có mấy " + vat + "?", kieu: "so", dap: d, ph: PH, ts: { a: a, b: b, them: them },
      hinh: them ? { loai: "cham", n: a, them: b } : { loai: "cham", n: a, bot: b },
      goi: [them ? "Thêm vào thì số lượng tăng lên." : "Lấy đi thì số lượng giảm xuống.", them ? "Đếm tiếp từ " + a + ": mỗi chấm mới đếm thêm một." : "Gạch đi " + b + " chấm rồi đếm số chấm còn lại.", them ? a + " thêm " + b + " là " + d + "." : a + " bớt " + b + " còn " + d + "."],
      giai: [them ? "Lúc đầu có " + a + ", thêm " + b + "." : "Lúc đầu có " + a + ", bớt " + b + ".", "Kết quả: " + d + " " + vat + "."],
      sai: them ? [{ v: a, vi: "Con chưa tính phần mới thêm vào." }] : [{ v: a + b, vi: "Con đã gộp thêm, còn ở đây là lấy bớt đi." }] };
  } });
  T({ id: "mn-quy-luat", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Xếp theo quy luật", yc: "Nhận ra nhóm hình lặp lại và nói được hình tiếp theo.", tao: function (r) {
    var kh = r.pick([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), hx = r.xao([0, 1, 2]), dai = kh.length * 2 + r.int(0, kh.length - 1), ds = [];
    for (var i = 0; i < dai; i++) ds.push(hx[kh[i % kh.length]]);
    var tiep = hx[kh[dai % kh.length]], ten = ["hình tròn", "hình tam giác", "hình vuông"];
    return { de: "Hình nào đứng tiếp theo trong dãy?", kieu: "chon", chon: ["Hình tròn", "Hình tam giác", "Hình vuông"], dap: tiep, ph: PH, hinh: { loai: "day-hinh", ds: ds }, ts: { ds: ds },
      goi: ["Đọc to tên các hình theo thứ tự và nghe xem nhóm nào lặp lại.", "Nhóm lặp lại là: " + kh.map(function (k) { return ten[hx[k]]; }).join(", ") + ".", "Hết một nhóm thì dãy bắt đầu lại từ hình đầu của nhóm."],
      giai: ["Nhóm lặp lại: " + kh.map(function (k) { return ten[hx[k]]; }).join(", ") + ".", "Hình tiếp theo là " + ten[tiep] + "."], sai: [] };
  } });
  T({ id: "mn-hinh", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Nhận biết hình", yc: "Gọi tên hình theo đặc điểm về cạnh.", tao: function (r) {
    var q = r.pick([{ h: "Hình nào có 3 cạnh?", d: 1, g: "Hình tam giác có 3 cạnh và 3 góc." }, { h: "Hình nào có 4 cạnh dài bằng nhau?", d: 2, g: "Hình vuông có 4 cạnh dài bằng nhau." }, { h: "Hình nào không có cạnh thẳng nào?", d: 0, g: "Hình tròn chỉ có đường cong, lăn được." }, { h: "Hình nào có 4 cạnh, trong đó 2 cạnh dài và 2 cạnh ngắn?", d: 3, g: "Hình chữ nhật có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau." }]);
    return { de: q.h, kieu: "chon", chon: ["Hình tròn", "Hình tam giác", "Hình vuông", "Hình chữ nhật"], dap: q.d, ph: PH, hinh: { loai: "bon-hinh" }, ts: { d: q.d },
      goi: ["Lấy ngón tay đi theo đường viền của từng hình.", "Mỗi lần ngón tay đổi hướng ở một góc là hết một cạnh. Đếm số cạnh của từng hình.", q.g], giai: [q.g], sai: [] };
  } });
  T({ id: "mn-tach-gop", cap: "MN", mon: "mamnon", pm: "Làm quen với toán", ten: "Tách và gộp số", yc: "Tách một số trong phạm vi 10 thành hai phần.", tao: function (r) {
    var n = r.int(4, 10), a = r.int(1, n - 1);
    return { de: n + " gồm " + a + " và mấy?", kieu: "so", dap: n - a, ph: PH, hinh: { loai: "cham", n: n, tach: a }, ts: { n: n, a: a },
      goi: ["Có " + n + " chấm. " + a + " chấm đã được tô màu.", "Đếm những chấm chưa tô màu.", "Đếm tiếp từ " + a + " cho tới " + n + ": con đếm thêm được mấy số?"],
      giai: ["Tách " + n + " chấm thành hai phần: " + a + " chấm tô màu và phần còn lại.", n + " gồm " + a + " và " + (n - a) + "."],
      sai: [{ v: n + a, vi: "Con đã gộp thêm, còn ở đây là tách ra." }] };
  } });

  /* =================== TIỂU HỌC =================== */
  T({ id: "th-cong-tru-10", cap: "TH", lop: [1], mon: "toan", pm: "Toán", ten: "Cộng, trừ trong phạm vi 10", yc: "Thực hiện được phép cộng, phép trừ trong phạm vi 10.", tao: function (r) {
    var cong = r.bool(), a, b, kq, dem = [], i;
    if (cong) { a = r.int(1, 8); b = r.int(1, 9 - a); kq = a + b; for (i = a + 1; i <= kq; i++) dem.push(i); }
    else { a = r.int(3, 10); b = r.int(1, a - 1); kq = a - b; for (i = a - 1; i >= kq; i--) dem.push(i); }
    return { de: "Tính: " + a + (cong ? " + " : " - ") + b, kieu: "so", dap: kq, ts: { a: a, b: b, cong: cong }, hinh: cong ? { loai: "cham", n: a, them: b } : { loai: "cham", n: a, bot: b },
      goi: [cong ? "Có " + a + " chấm xanh, thêm " + b + " chấm vàng." : "Có " + a + " chấm, gạch đi " + b + " chấm.", cong ? "Đếm tiếp từ " + a + ", mỗi chấm vàng đếm thêm một số." : "Đếm lùi từ " + a + ", mỗi chấm bị gạch lùi một số.", (cong ? "Đếm tiếp: " : "Đếm lùi: ") + dem.join(", ") + "."],
      giai: [(cong ? "Đếm tiếp từ " + a + ": " : "Đếm lùi từ " + a + ": ") + dem.join(", ") + ".", a + (cong ? " + " : " - ") + b + " = " + kq + "."],
      sai: cong ? (a !== b ? [{ v: Math.abs(a - b), vi: "Em đã làm phép trừ. Dấu + nghĩa là thêm vào." }] : []) : [{ v: a + b, vi: "Em đã làm phép cộng. Dấu - nghĩa là bớt đi." }] };
  } });
  T({ id: "th-cong-tru-khong-nho", cap: "TH", lop: [1], mon: "toan", pm: "Toán", ten: "Cộng, trừ không nhớ trong phạm vi 100", yc: "Cộng, trừ hai số có hai chữ số, không nhớ.", tao: function (r) {
    var cong = r.bool(), c1, c2, d1, d2, a, b, kq;
    if (cong) { c1 = r.int(1, 7); c2 = r.int(1, 8 - c1); d1 = r.int(0, 8); d2 = r.int(1, 9 - d1); } else { c1 = r.int(2, 9); c2 = r.int(1, c1 - 1); d1 = r.int(1, 9); d2 = r.int(0, d1); }
    a = c1 * 10 + d1; b = c2 * 10 + d2; kq = cong ? a + b : a - b;
    var pt = cong ? " + " : " - ", dvi = cong ? d1 + d2 : d1 - d2, chuc = cong ? c1 + c2 : c1 - c2;
    return { de: "Tính: " + a + pt + b, kieu: "so", dap: kq, ts: { a: a, b: b, cong: cong }, hinh: { loai: "tia-so", tu: a, buoc: cong ? [c2 * 10, d2] : [-c2 * 10, -d2] },
      goi: ["Tách mỗi số thành chục và đơn vị: " + a + " gồm " + c1 + " chục " + d1 + " đơn vị; " + b + " gồm " + c2 + " chục " + d2 + " đơn vị.", "Tính hàng đơn vị trước: " + d1 + pt + d2 + " = " + dvi + ".", "Tính hàng chục: " + c1 + pt + c2 + " = " + chuc + ". Ghép chục và đơn vị lại."],
      giai: ["Hàng đơn vị: " + d1 + pt + d2 + " = " + dvi + ".", "Hàng chục: " + c1 + pt + c2 + " = " + chuc + ".", a + pt + b + " = " + kq + "."],
      sai: cong ? (a - b > 0 ? [{ v: a - b, vi: "Em đã làm phép trừ. Dấu + nghĩa là gộp hai số lại." }] : []) : [{ v: a + b, vi: "Em đã làm phép cộng. Dấu - nghĩa là bớt đi." }] };
  } });
  T({ id: "th-cong-tru", cap: "TH", lop: [2], mon: "toan", pm: "Toán", ten: "Cộng, trừ có nhớ trong phạm vi 100", yc: "Thực hiện được phép cộng, phép trừ có nhớ.", tao: function (r) {
    var a, b;
    if (r.bool()) {
      do { a = r.int(15, 68); b = r.int(13, 29); } while (a % 10 + b % 10 < 10 || a + b > 99);
      var dv = a % 10 + b % 10, ch = Math.floor(a / 10) + Math.floor(b / 10) + 1;
      return { de: "Tính: " + a + " + " + b, kieu: "so", dap: a + b, ts: { a: a, b: b, pt: "+" }, hinh: { loai: "tia-so", tu: a, buoc: [b - b % 10, b % 10] },
        goi: ["Tách " + b + " thành " + (b - b % 10) + " và " + (b % 10) + ".", "Cộng hàng đơn vị trước: " + (a % 10) + " + " + (b % 10) + " = " + dv + ", viết " + (dv % 10) + " nhớ 1.", "Cộng hàng chục: " + Math.floor(a / 10) + " + " + Math.floor(b / 10) + " + 1 (nhớ) = " + ch + "."],
        giai: ["Hàng đơn vị: " + (a % 10) + " + " + (b % 10) + " = " + dv + ", viết " + (dv % 10) + ", nhớ 1.", "Hàng chục: " + Math.floor(a / 10) + " + " + Math.floor(b / 10) + " + 1 = " + ch + ".", a + " + " + b + " = " + (a + b) + "."],
        sai: [{ v: a + b - 10, vi: "Em quên nhớ 1 sang hàng chục." }] };
    }
    do { a = r.int(31, 95); b = r.int(12, a - 5); } while (a % 10 >= b % 10);
    var sai1 = (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + (b % 10 - a % 10);
    return { de: "Tính: " + a + " - " + b, kieu: "so", dap: a - b, ts: { a: a, b: b, pt: "-" }, hinh: { loai: "tia-so", tu: a, buoc: [-(b - b % 10), -(b % 10)] },
      goi: ["Hàng đơn vị: " + (a % 10) + " không trừ được " + (b % 10) + ". Cần mượn 1 chục.", "Mượn 1 chục: " + (a % 10 + 10) + " - " + (b % 10) + " = " + (a % 10 + 10 - b % 10) + ".", "Hàng chục đã cho mượn 1 nên còn " + (Math.floor(a / 10) - 1) + "; " + (Math.floor(a / 10) - 1) + " - " + Math.floor(b / 10) + " = " + (Math.floor(a / 10) - 1 - Math.floor(b / 10)) + "."],
      giai: ["Hàng đơn vị: mượn 1 chục, " + (a % 10 + 10) + " - " + (b % 10) + " = " + (a % 10 + 10 - b % 10) + ".", "Hàng chục: " + (Math.floor(a / 10) - 1) + " - " + Math.floor(b / 10) + " = " + (Math.floor(a / 10) - 1 - Math.floor(b / 10)) + ".", a + " - " + b + " = " + (a - b) + "."],
      sai: [{ v: sai1, vi: "Em lấy số lớn trừ số bé ở hàng đơn vị. Khi hàng đơn vị không đủ trừ thì phải mượn 1 chục." }] };
  } });
  T({ id: "th-bang-nhan", cap: "TH", lop: [2, 3], mon: "toan", pm: "Toán", ten: "Bảng nhân", yc: "Hiểu phép nhân là gộp các nhóm bằng nhau và thuộc bảng nhân.", tao: function (r) {
    var a = r.int(2, 9), b = r.int(2, 9);
    return { de: "Tính: " + a + " × " + b, kieu: "so", dap: a * b, ts: { a: a, b: b }, hinh: { loai: "mang", hang: a, cot: b },
      goi: [a + " × " + b + " nghĩa là lấy " + b + " cộng với chính nó " + a + " lần.", "Nhìn hình: có " + a + " hàng, mỗi hàng " + b + " chấm.", b + " × " + (a - 1) + " = " + b * (a - 1) + "; thêm một hàng " + b + " chấm nữa."],
      giai: ["Có " + a + " hàng, mỗi hàng " + b + " chấm.", a + " × " + b + " = " + a * b + "."],
      sai: [{ v: a + b, vi: "Em đã cộng hai số. Phép nhân là lấy " + a + " nhóm, mỗi nhóm " + b + "." }] };
  } });
  T({ id: "th-chia-du", cap: "TH", lop: [3], mon: "toan", pm: "Toán", ten: "Phép chia có dư", yc: "Tìm được thương và số dư, biết số dư bé hơn số chia.", tao: function (r) {
    var d = r.int(3, 9), q = r.int(4, 12), du = r.int(1, d - 1), N = d * q + du;
    return { de: N + " : " + d + " = ? (dư ?)", kieu: "cap", nhan: ["Thương", "Số dư"], dap: [q, du], ts: { N: N, d: d },
      goi: ["Tìm số lớn nhất không vượt quá " + N + " mà chia hết cho " + d + ".", d + " × " + q + " = " + d * q + ".", "Số dư = " + N + " - " + d * q + ". Số dư luôn bé hơn số chia."],
      giai: [d + " × " + q + " = " + d * q + " (còn " + d + " × " + (q + 1) + " = " + d * (q + 1) + " thì vượt quá " + N + ").", N + " - " + d * q + " = " + du + ".", N + " : " + d + " = " + q + " (dư " + du + ")."],
      sai: [{ v: [q - 1, du + d], vi: "Số dư phải bé hơn số chia. Ở đây còn chia tiếp được một lần nữa." }] };
  } });
  T({ id: "th-gap-lan", cap: "TH", lop: [3], mon: "toan", pm: "Toán", lk: "thanh", ten: "Gấp một số lên nhiều lần", yc: "Giải bài toán hai bước có quan hệ gấp một số lần.", tao: function (r) {
    var t = hai(r), a = r.int(6, 18), k = r.int(2, 5);
    return { de: t[0] + " có " + a + " viên bi. " + t[1] + " có số bi gấp " + k + " lần của " + t[0] + ". Hỏi cả hai bạn có bao nhiêu viên bi?", kieu: "so", dap: a + a * k, dv: "viên", ts: { a: a, k: k },
      hinh: { loai: "thanh", ds: [{ ten: t[0], phan: 1 }, { ten: t[1], phan: k }], moi: a },
      goi: ["Vẽ số bi của " + t[0] + " là 1 thanh. Số bi của " + t[1] + " là mấy thanh như thế?", "Số bi của " + t[1] + ": " + a + " × " + k + ".", "Cả hai bạn có 1 + " + k + " = " + (k + 1) + " phần bằng nhau, mỗi phần " + a + " viên."],
      giai: ["Số bi của " + t[1] + ": " + a + " × " + k + " = " + a * k + " (viên).", "Cả hai bạn có: " + a + " + " + a * k + " = " + (a + a * k) + " (viên)."],
      sai: [{ v: a * k, vi: "Đó mới là số bi của " + t[1] + ". Đề hỏi tổng của cả hai bạn." }, { v: a + k, vi: "\"Gấp " + k + " lần\" là nhân với " + k + ", không phải cộng thêm " + k + "." }] };
  } });
  T({ id: "th-phan-so", cap: "TH", lop: [4, 5], mon: "toan", pm: "Toán", ten: "Cộng, trừ hai phân số khác mẫu", yc: "Quy đồng mẫu số rồi cộng, trừ; rút gọn kết quả.", tao: function (r) {
    var c = r.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 6], [2, 7], [4, 5], [3, 8], [5, 6]]), b = c[0], d = c[1], a = r.int(1, b - 1), e = r.int(1, d - 1), cong = r.bool();
    if (!cong && a * d === e * b) cong = true;
    if (!cong && a * d < e * b) { var x = a; a = e; e = x; x = b; b = d; d = x; }
    var m = bcnn(b, d), t1 = a * (m / b), t2 = e * (m / d), kq = ps(cong ? t1 + t2 : t1 - t2, m), pt = cong ? " + " : " - ";
    return { de: "Tính: " + PS(a, b) + pt + PS(e, d), kieu: "phanso", dap: kq, ts: { a: a, b: b, c: e, d: d, cong: cong }, hinh: { loai: "phan-so", ds: [[a, b], [e, d]] },
      goi: ["Hai phân số chưa cùng mẫu. Tìm một mẫu số chung của " + b + " và " + d + ".", "Mẫu số chung: " + m + ". Quy đồng: " + PS(a, b) + " = " + PS(t1, m) + "; " + PS(e, d) + " = " + PS(t2, m) + ".", "Lấy hai tử số " + (cong ? "cộng" : "trừ") + " với nhau, giữ nguyên mẫu số " + m + ", rồi rút gọn nếu được."],
      giai: ["Quy đồng mẫu số: " + PS(a, b) + " = " + PS(t1, m) + "; " + PS(e, d) + " = " + PS(t2, m) + ".", PS(t1, m) + pt + PS(t2, m) + " = " + PS(cong ? t1 + t2 : t1 - t2, m) + ".", "Kết quả sau khi rút gọn: " + PSo(kq) + "."],
      sai: cong ? [{ v: ps(a + e, b + d), vi: "Em đã cộng tử với tử, mẫu với mẫu. Hai phân số khác mẫu phải quy đồng mẫu số trước." }] : [{ v: ps(Math.abs(a - e), Math.abs(b - d) || 1), vi: "Không trừ tử với tử, mẫu với mẫu. Phải quy đồng mẫu số trước." }] };
  } });
  T({ id: "th-thap-phan", cap: "TH", lop: [5], mon: "toan", pm: "Toán", ten: "Nhân hai số thập phân", yc: "Nhân như số tự nhiên rồi đặt dấu phẩy đúng chỗ.", tao: function (r) {
    var A = r.int(12, 95), B = r.bool() ? r.int(2, 9) : r.int(11, 35); if (A % 10 === 0) A += 3; if (B % 10 === 0) B += 1;
    var d = A * B / 100;
    return { de: "Tính: " + S(A / 10) + " × " + S(B / 10), kieu: "so", dap: tron(d, 2), ts: { A: A, B: B },
      goi: ["Tạm bỏ dấu phẩy, nhân như hai số tự nhiên: " + A + " × " + B + ".", A + " × " + B + " = " + A * B + ".", "Cả hai thừa số có tất cả 2 chữ số ở phần thập phân. Ở tích, tách ra 2 chữ số kể từ phải sang trái."],
      giai: [A + " × " + B + " = " + A * B + ".", "Hai thừa số có tất cả 2 chữ số ở phần thập phân nên tích có 2 chữ số ở phần thập phân.", S(A / 10) + " × " + S(B / 10) + " = " + S(d) + "."],
      sai: [{ v: A * B / 10, vi: "Dấu phẩy đặt lệch một hàng. Đếm lại số chữ số ở phần thập phân của cả hai thừa số." }, { v: A * B / 1000, vi: "Dấu phẩy đặt lệch một hàng. Tích chỉ có 2 chữ số ở phần thập phân." }] };
  } });
  T({ id: "th-phan-tram", cap: "TH", lop: [5], mon: "toan", pm: "Toán", ten: "Tỉ số phần trăm", yc: "Tìm giá trị phần trăm của một số và tìm tỉ số phần trăm của hai số.", tao: function (r) {
    var n, k, m;
    if (r.bool()) {
      do { n = r.pick([40, 50, 60, 80, 120, 150, 200, 250, 300, 400]); k = r.pick([10, 15, 20, 25, 30, 40, 60, 75]); } while (n * k % 100 !== 0);
      m = n * k / 100;
      return { de: "Một trường có " + n + " học sinh, trong đó " + k + "% là học sinh nữ. Trường có bao nhiêu học sinh nữ?", kieu: "so", dap: m, dv: "học sinh", ts: { n: n, k: k, kieu: 1 },
        goi: [k + "% của " + n + " nghĩa là chia " + n + " thành 100 phần bằng nhau rồi lấy " + k + " phần.", "1% của " + n + " là " + n + " : 100 = " + S(n / 100) + ".", "Lấy " + S(n / 100) + " × " + k + "."],
        giai: ["1% số học sinh: " + n + " : 100 = " + S(n / 100) + ".", "Số học sinh nữ: " + S(n / 100) + " × " + k + " = " + m + " (học sinh)."],
        sai: [{ v: n * k, vi: "Em quên chia cho 100." }, { v: n - m, vi: "Đó là số học sinh nam (phần còn lại)." }] };
    }
    n = r.pick([20, 25, 40, 50]); k = r.pick([20, 40, 60, 80]); m = n * k / 100;
    return { de: "Lớp có " + n + " học sinh, trong đó " + m + " bạn thích bóng đá. Số bạn thích bóng đá chiếm bao nhiêu phần trăm số học sinh cả lớp?", kieu: "so", dap: k, dv: "%", ts: { n: n, m: m, kieu: 2 },
      goi: ["Tìm thương của " + m + " và " + n + ".", m + " : " + n + " = " + S(m / n) + ".", "Nhân thương với 100 rồi viết thêm kí hiệu %."],
      giai: [m + " : " + n + " = " + S(m / n) + ".", S(m / n) + " = " + k + "%."],
      sai: [{ v: tron(n / m * 100, 2), vi: "Em chia ngược. Lấy số bạn thích bóng đá chia cho số học sinh cả lớp." }] };
  } });
  T({ id: "th-chu-nhat", cap: "TH", lop: [3, 4], mon: "toan", pm: "Toán", ten: "Chu vi và diện tích hình chữ nhật", yc: "Phân biệt và tính được chu vi, diện tích hình chữ nhật.", tao: function (r) {
    var a = r.int(6, 25), b = r.int(3, a - 1), cv = r.bool();
    return { de: "Hình chữ nhật có chiều dài " + a + " cm, chiều rộng " + b + " cm. Tính " + (cv ? "chu vi" : "diện tích") + " của hình.", kieu: "so", dap: cv ? 2 * (a + b) : a * b, dv: cv ? "cm" : "cm²", ts: { a: a, b: b, cv: cv }, hinh: { loai: "chu-nhat", a: a, b: b },
      goi: cv ? ["Chu vi là độ dài đường bao quanh hình.", "Hình chữ nhật có 2 chiều dài và 2 chiều rộng.", "(" + a + " + " + b + ") × 2."] : ["Diện tích là số ô vuông 1 cm² phủ kín hình.", "Mỗi hàng có " + a + " ô, có " + b + " hàng.", a + " × " + b + "."],
      giai: cv ? ["Chu vi = (dài + rộng) × 2.", "(" + a + " + " + b + ") × 2 = " + 2 * (a + b) + " (cm)."] : ["Diện tích = dài × rộng.", a + " × " + b + " = " + a * b + " (cm²)."],
      sai: cv ? [{ v: a + b, vi: "Em mới cộng một chiều dài và một chiều rộng. Hình chữ nhật có 2 chiều dài và 2 chiều rộng." }, { v: a * b, vi: "Em đã tính diện tích. Chu vi là độ dài đường bao quanh." }] : [{ v: 2 * (a + b), vi: "Em đã tính chu vi. Diện tích = dài × rộng." }] };
  } });
  T({ id: "th-doi-don-vi", cap: "TH", lop: [3, 4, 5], mon: "toan", pm: "Toán", ten: "Đổi đơn vị đo", yc: "Đổi giữa các đơn vị đo độ dài, khối lượng, thời gian, diện tích, dung tích.", tao: function (r) {
    var c = r.pick([{ a: "m", b: "cm", k: 100 }, { a: "km", b: "m", k: 1000 }, { a: "kg", b: "g", k: 1000 }, { a: "giờ", b: "phút", k: 60 }, { a: "m²", b: "dm²", k: 100 }, { a: "tấn", b: "kg", k: 1000 }, { a: "l", b: "ml", k: 1000 }, { a: "dm", b: "mm", k: 100 }]);
    var x = c.a === "giờ" ? r.pick([0.5, 1.5, 2, 2.5, 3]) : (r.bool() ? r.int(2, 25) : r.int(2, 9) + 0.5), xuoi = r.bool(), y = tron(x * c.k, 3);
    return { de: xuoi ? "Đổi: " + S(x) + " " + c.a + " = ? " + c.b : "Đổi: " + S(y) + " " + c.b + " = ? " + c.a, kieu: "so", dap: xuoi ? y : x, dv: xuoi ? c.b : c.a, ts: { x: x, k: c.k, xuoi: xuoi },
      goi: ["1 " + c.a + " = " + S(c.k) + " " + c.b + ".", xuoi ? "Đổi từ đơn vị lớn sang đơn vị bé: số đo tăng lên, ta nhân." : "Đổi từ đơn vị bé sang đơn vị lớn: số đo giảm đi, ta chia.", xuoi ? S(x) + " × " + S(c.k) + "." : S(y) + " : " + S(c.k) + "."],
      giai: ["1 " + c.a + " = " + S(c.k) + " " + c.b + ".", xuoi ? S(x) + " " + c.a + " = " + S(x) + " × " + S(c.k) + " = " + S(y) + " " + c.b + "." : S(y) + " " + c.b + " = " + S(y) + " : " + S(c.k) + " = " + S(x) + " " + c.a + "."],
      sai: [{ v: xuoi ? tron(x / c.k, 6) : tron(y * c.k, 3), vi: "Em đổi ngược chiều. " + (xuoi ? "Sang đơn vị bé hơn thì số đo phải lớn lên." : "Sang đơn vị lớn hơn thì số đo phải nhỏ đi.") }] };
  } });
  T({ id: "th-trung-binh", cap: "TH", lop: [4], mon: "toan", pm: "Toán", ten: "Trung bình cộng", yc: "Tính trung bình cộng của nhiều số.", tao: function (r) {
    var k = r.pick([3, 4]), m = r.int(20, 90), ds, tong;
    do { ds = []; tong = 0; for (var i = 0; i < k - 1; i++) { var d = r.int(-9, 9); ds.push(m + d); tong += d; } } while (Math.abs(tong) > 9);
    ds.push(m - tong);
    var s = ds.reduce(function (a, b) { return a + b; }, 0), ngay = k === 3 ? "ba" : "bốn";
    return { de: "Trong " + ngay + " ngày, một bạn đọc được lần lượt " + ds.join(", ") + " trang sách. Trung bình mỗi ngày bạn đọc được bao nhiêu trang?", kieu: "so", dap: m, dv: "trang", ts: { ds: ds },
      goi: ["Trung bình cộng = tổng các số chia cho số các số hạng.", "Tổng: " + ds.join(" + ") + " = " + s + ".", s + " : " + k + "."],
      giai: ["Tổng số trang: " + ds.join(" + ") + " = " + s + ".", "Trung bình mỗi ngày: " + s + " : " + k + " = " + m + " (trang)."],
      sai: [{ v: s, vi: "Đó là tổng. Còn phải chia cho số ngày." }, { v: tron(s / 2, 2), vi: "Em chia cho 2. Ở đây có " + k + " số nên phải chia cho " + k + "." }] };
  } });
  T({ id: "th-tong-hieu", cap: "TH", lop: [4], mon: "toan", pm: "Toán", ten: "Tìm hai số khi biết tổng và hiệu", yc: "Vẽ sơ đồ và giải bài toán tổng - hiệu.", tao: function (r) {
    var be = r.int(8, 40), D = r.int(2, 20), lon = be + D, Sg = lon + be, t = hai(r);
    return { de: "Hai bạn " + t[0] + " và " + t[1] + " có tất cả " + Sg + " quyển truyện. " + t[0] + " có nhiều hơn " + t[1] + " " + D + " quyển. Hỏi mỗi bạn có bao nhiêu quyển?", kieu: "cap", nhan: [t[0], t[1]], dap: [lon, be], ts: { S: Sg, D: D },
      hinh: { loai: "thanh", ds: [{ ten: t[0], phan: 1, them: D }, { ten: t[1], phan: 1 }], tong: Sg },
      goi: ["Vẽ hai thanh. Thanh của " + t[0] + " dài hơn thanh của " + t[1] + " một đoạn " + D + ".", "Nếu bớt đoạn " + D + " đi thì hai thanh bằng nhau và tổng còn " + Sg + " - " + D + " = " + (Sg - D) + ".", "Số bé = (" + Sg + " - " + D + ") : 2. Số lớn = số bé + " + D + "."],
      giai: ["Số truyện của " + t[1] + ": (" + Sg + " - " + D + ") : 2 = " + be + " (quyển).", "Số truyện của " + t[0] + ": " + be + " + " + D + " = " + lon + " (quyển)."],
      sai: Sg % 2 === 0 ? [{ v: [Sg / 2 + D, Sg / 2 - D], vi: "Em chia đôi tổng rồi mới cộng, trừ cả hiệu. Phải bớt hiệu trước rồi mới chia đôi." }] : [] };
  } });
  T({ id: "th-chuyen-dong", cap: "TH", lop: [5], mon: "toan", pm: "Toán", ten: "Toán chuyển động đều", yc: "Dùng được quan hệ quãng đường, vận tốc, thời gian.", tao: function (r) {
    var v = r.pick([12, 15, 36, 40, 45, 48, 50, 60]), t = r.pick([0.5, 1.5, 2, 2.5, 3]), s = v * t, xe = v <= 15 ? "Một người đi xe đạp" : v <= 45 ? "Một người đi xe máy" : "Một ô tô", hoi = r.pick(["s", "v", "t"]);
    if (hoi === "s") return { de: xe + " đi với vận tốc " + v + " km/giờ trong " + S(t) + " giờ. Tính quãng đường đi được.", kieu: "so", dap: s, dv: "km", ts: { v: v, t: t, hoi: hoi },
      goi: ["Mỗi giờ đi được " + v + " km.", "Quãng đường = vận tốc × thời gian.", v + " × " + S(t) + "."], giai: ["s = v × t.", v + " × " + S(t) + " = " + S(s) + " (km)."], sai: [{ v: tron(v / t, 2), vi: "Tìm quãng đường thì nhân vận tốc với thời gian." }] };
    if (hoi === "v") return { de: xe + " đi quãng đường " + S(s) + " km hết " + S(t) + " giờ. Tính vận tốc.", kieu: "so", dap: v, dv: "km/giờ", ts: { v: v, t: t, hoi: hoi },
      goi: ["Vận tốc cho biết mỗi giờ đi được bao nhiêu ki-lô-mét.", "Vận tốc = quãng đường : thời gian.", S(s) + " : " + S(t) + "."], giai: ["v = s : t.", S(s) + " : " + S(t) + " = " + v + " (km/giờ)."], sai: [{ v: tron(s * t, 2), vi: "Tìm vận tốc thì lấy quãng đường chia cho thời gian." }] };
    return { de: xe + " đi quãng đường " + S(s) + " km với vận tốc " + v + " km/giờ. Tính thời gian đi.", kieu: "so", dap: t, dv: "giờ", ts: { v: v, t: t, hoi: hoi },
      goi: ["Mỗi giờ đi được " + v + " km. Cần mấy giờ để đi hết " + S(s) + " km?", "Thời gian = quãng đường : vận tốc.", S(s) + " : " + v + "."], giai: ["t = s : v.", S(s) + " : " + v + " = " + S(t) + " (giờ)."], sai: [{ v: tron(v / s, 4), vi: "Lấy quãng đường chia cho vận tốc, không phải ngược lại." }] };
  } });
  T({ id: "th-the-tich", cap: "TH", lop: [5], mon: "toan", pm: "Toán", ten: "Thể tích hình hộp chữ nhật", yc: "Tính thể tích hình hộp chữ nhật.", tao: function (r) {
    var a = r.int(4, 12), b = r.int(2, a), c = r.int(2, 10);
    return { de: "Một bể cá hình hộp chữ nhật dài " + a + " dm, rộng " + b + " dm, cao " + c + " dm. Tính thể tích của bể.", kieu: "so", dap: a * b * c, dv: "dm³", ts: { a: a, b: b, c: c },
      goi: ["Thể tích là số khối lập phương 1 dm³ xếp đầy bể.", "Lớp đáy có " + a + " × " + b + " = " + a * b + " khối. Có " + c + " lớp như thế.", a * b + " × " + c + "."],
      giai: ["V = dài × rộng × cao.", a + " × " + b + " × " + c + " = " + a * b * c + " (dm³)."],
      sai: [{ v: a + b + c, vi: "Em đã cộng ba kích thước. Thể tích = dài × rộng × cao." }, { v: a * b, vi: "Đó mới là diện tích đáy. Còn phải nhân với chiều cao." }] };
  } });
  T({ id: "th-phan-con-lai", cap: "TH", lop: [4, 5], mon: "toan", pm: "Toán", lk: "thanh", ten: "Tìm phần còn lại bằng thanh số", yc: "Dùng thanh chia phần để giải bài toán về phân số của một số.", tao: function (r) {
    var mau = r.pick([4, 5, 6, 8]), k = r.int(3, 9), tu = r.int(1, mau - 1), L = mau * k, con = L * (mau - tu) / mau;
    return { de: "Một tấm vải dài " + L + " m. Cửa hàng đã bán " + PS(tu, mau) + " tấm vải. Hỏi tấm vải còn lại bao nhiêu mét?", kieu: "so", dap: con, dv: "m", ts: { L: L, tu: tu, mau: mau }, hinh: { loai: "thanh-phan", mau: mau, tu: tu, tong: L },
      goi: ["Vẽ tấm vải thành một thanh, chia thành " + mau + " phần bằng nhau.", "Mỗi phần dài " + L + " : " + mau + " = " + k + " m. Đã bán " + tu + " phần.", "Còn lại " + (mau - tu) + " phần, mỗi phần " + k + " m."],
      giai: ["Mỗi phần: " + L + " : " + mau + " = " + k + " (m).", "Còn lại " + mau + " - " + tu + " = " + (mau - tu) + " phần: " + k + " × " + (mau - tu) + " = " + con + " (m)."],
      sai: [{ v: L * tu / mau, vi: "Đó là phần đã bán. Đề hỏi phần còn lại." }] };
  } });
  T({ id: "th-mua-hang", cap: "TH", lop: [3, 4], mon: "toan", pm: "Toán", lk: "doi", ten: "Đi chợ và tiền thừa", yc: "Giải bài toán nhiều bước với tiền Việt Nam.", tao: function (r) {
    var p = r.pick([12000, 15000, 18000, 22000]), a = r.int(2, 4), q = r.pick([8000, 9000, 12000]), b = r.int(1, 3), tong = a * p + b * q, To = tong < 95000 ? 100000 : tong < 195000 ? 200000 : 500000;
    return { de: "Mẹ mua " + a + " kg gạo giá " + S(p) + " đồng một ki-lô-gam và " + b + " chai nước giá " + S(q) + " đồng một chai. Mẹ đưa cô bán hàng tờ " + S(To) + " đồng. Hỏi cô bán hàng trả lại mẹ bao nhiêu tiền?", kieu: "so", dap: To - tong, dv: "đồng", ts: { p: p, a: a, q: q, b: b, T: To, hang: ["Gạo (kg)", "Nước (chai)"] },
      goi: ["Bài này có ba bước: tiền gạo, tiền nước, rồi tiền trả lại.", "Tiền gạo: " + a + " × " + S(p) + ". Tiền nước: " + b + " × " + S(q) + ".", "Tiền trả lại = tiền mẹ đưa - tổng tiền mua."],
      giai: ["Tiền gạo: " + a + " × " + S(p) + " = " + S(a * p) + " (đồng).", "Tiền nước: " + b + " × " + S(q) + " = " + S(b * q) + " (đồng).", "Tổng: " + S(a * p) + " + " + S(b * q) + " = " + S(tong) + " (đồng).", "Trả lại: " + S(To) + " - " + S(tong) + " = " + S(To - tong) + " (đồng)."],
      sai: [{ v: tong, vi: "Đó là số tiền phải trả. Đề hỏi số tiền được trả lại." }] };
  } });
  T({ id: "th-bieu-do", cap: "TH", lop: [3, 4, 5], mon: "toan", pm: "Toán", lk: "lieu", ten: "Đọc biểu đồ cột", yc: "Đọc số liệu trên biểu đồ cột và so sánh.", tao: function (r) {
    var gt = []; while (gt.length < 4) { var x = r.int(12, 40); if (gt.indexOf(x) < 0) gt.push(x); }
    var nh = ["4A", "4B", "4C", "4D"], mx = Math.max.apply(null, gt), mn = Math.min.apply(null, gt);
    return { de: "Biểu đồ cho biết số cây bốn lớp đã trồng. Lớp trồng nhiều nhất hơn lớp trồng ít nhất bao nhiêu cây?", kieu: "so", dap: mx - mn, dv: "cây", ts: { gt: gt }, hinh: { loai: "cot", nhan: nh, gt: gt, dv: "cây" },
      goi: ["Tìm cột cao nhất và cột thấp nhất.", "Lớp " + nh[gt.indexOf(mx)] + " trồng " + mx + " cây; lớp " + nh[gt.indexOf(mn)] + " trồng " + mn + " cây.", "Lấy số lớn trừ số bé."],
      giai: ["Nhiều nhất: lớp " + nh[gt.indexOf(mx)] + ", " + mx + " cây. Ít nhất: lớp " + nh[gt.indexOf(mn)] + ", " + mn + " cây.", mx + " - " + mn + " = " + (mx - mn) + " (cây)."],
      sai: [{ v: mx, vi: "Đó là số cây của lớp trồng nhiều nhất. Đề hỏi nhiều hơn bao nhiêu cây." }, { v: mx + mn, vi: "\"Nhiều hơn bao nhiêu\" là phép trừ, không phải phép cộng." }] };
  } });

  /* =================== TRUNG HỌC CƠ SỞ =================== */
  T({ id: "cs-so-nguyen", cap: "CS", lop: [6], mon: "toan", pm: "Toán", ten: "Phép tính với số nguyên", yc: "Thực hiện đúng thứ tự phép tính và quy tắc dấu.", tao: function (r) {
    var a = r.int(-20, 20), b = r.int(2, 15), c = r.int(2, 9), d = r.int(2, 9), kq = a + b - c * d;
    return { de: "Tính: " + ngoac(a) + " - (-" + b + ") + " + c + " × (-" + d + ")", kieu: "so", dap: kq, ts: { a: a, b: b, c: c, d: d },
      goi: ["Thực hiện phép nhân trước.", c + " × (-" + d + ") = -" + c * d + ".", "- (-" + b + ") = + " + b + ". Còn lại: " + ngoac(a) + " + " + b + " - " + c * d + "."],
      giai: [c + " × (-" + d + ") = -" + c * d + ".", "Trừ một số âm là cộng với số đối: - (-" + b + ") = + " + b + ".", ngoac(a) + " + " + b + " - " + c * d + " = " + S(kq) + "."],
      sai: [{ v: a - b - c * d, vi: "Trừ một số âm là cộng với số đối của nó: - (-" + b + ") = + " + b + "." }, { v: a + b + c * d, vi: "Tích của một số dương và một số âm là số âm." }] };
  } });
  T({ id: "cs-ucln-bcnn", cap: "CS", lop: [6], mon: "toan", pm: "Toán", ten: "ƯCLN và BCNN", yc: "Tìm ƯCLN, BCNN của hai số bằng phân tích ra thừa số nguyên tố.", tao: function (r) {
    var gg = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), mn = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [2, 7], [3, 7]]), a = gg * mn[0], b = gg * mn[1], u = r.bool(), bc = gg * mn[0] * mn[1];
    return { de: "Tìm " + (u ? "ƯCLN" : "BCNN") + " của " + a + " và " + b + ".", kieu: "so", dap: u ? gg : bc, ts: { a: a, b: b, u: u },
      goi: ["Phân tích mỗi số ra thừa số nguyên tố.", a + " = " + ptnt(a) + "; " + b + " = " + ptnt(b) + ".", u ? "ƯCLN: lấy các thừa số chung, mỗi thừa số với số mũ nhỏ nhất." : "BCNN: lấy các thừa số chung và riêng, mỗi thừa số với số mũ lớn nhất."],
      giai: [a + " = " + ptnt(a) + "; " + b + " = " + ptnt(b) + ".", u ? "Thừa số chung với số mũ nhỏ nhất cho ƯCLN = " + gg + "." : "Thừa số chung và riêng với số mũ lớn nhất cho BCNN = " + bc + ".", "Kiểm tra: ƯCLN × BCNN = " + gg + " × " + bc + " = " + a + " × " + b + "."],
      sai: u ? [{ v: bc, vi: "Đó là BCNN. ƯCLN là ước chung lớn nhất nên không thể lớn hơn hai số đã cho." }] : [{ v: a * b, vi: "Tích hai số là một bội chung nhưng chưa chắc nhỏ nhất. BCNN = tích hai số : ƯCLN." }, { v: gg, vi: "Đó là ƯCLN. BCNN là bội chung nhỏ nhất nên không thể nhỏ hơn hai số đã cho." }] };
  } });
  T({ id: "cs-ti-le-thuc", cap: "CS", lop: [7], mon: "toan", pm: "Toán", ten: "Tỉ lệ thức", yc: "Tìm số hạng chưa biết của một tỉ lệ thức.", tao: function (r) {
    var b = r.int(2, 9), k = r.int(2, 6), a = r.int(1, 12); if (a === b) a++; var d = b * k, x = a * k;
    return { de: "Tìm x, biết: " + PS(a, b) + " = " + PS("x", d), kieu: "so", dap: x, ts: { a: a, b: b, d: d },
      goi: ["Trong tỉ lệ thức, tích hai số ở hai góc chéo bằng nhau.", a + " × " + d + " = " + b + " × x.", "x = " + a + " × " + d + " : " + b + "."],
      giai: ["Tích chéo: " + a + " × " + d + " = " + b + " × x.", "x = " + a * d + " : " + b + " = " + x + "."],
      sai: [{ v: a + (d - b), vi: "Tỉ lệ thức là hai tỉ số bằng nhau, không phải hai hiệu bằng nhau. Dùng tích chéo." }] };
  } });
  T({ id: "cs-luy-thua", cap: "CS", lop: [6, 7], mon: "toan", pm: "Toán", ten: "Lũy thừa cùng cơ số", yc: "Nhân, chia hai lũy thừa cùng cơ số và tính lũy thừa của lũy thừa.", tao: function (r) {
    var a = r.pick([2, 3, 5, 7, 10]), m = r.int(3, 7), n = r.int(2, 5), kieu = r.pick([1, 2, 3]); if (kieu === 2 && m <= n) m = n + r.int(1, 3);
    var de = kieu === 1 ? mu(a, m) + " × " + mu(a, n) : kieu === 2 ? mu(a, m) + " : " + mu(a, n) : "(" + mu(a, m) + ")<sup>" + n + "</sup>", kq = kieu === 1 ? m + n : kieu === 2 ? m - n : m * n;
    var qt = kieu === 1 ? "Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ." : kieu === 2 ? "Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số, trừ các số mũ." : "Lũy thừa của lũy thừa: giữ nguyên cơ số, nhân các số mũ.";
    return { de: "Viết kết quả dưới dạng một lũy thừa của " + a + ": " + de + " = " + a + "<sup>?</sup>. Nhập số mũ.", kieu: "so", dap: kq, ts: { a: a, m: m, n: n, kieu: kieu },
      goi: [mu(a, m) + " là tích của " + m + " thừa số " + a + ".", qt, kieu === 1 ? m + " + " + n + "." : kieu === 2 ? m + " - " + n + "." : m + " × " + n + "."],
      giai: [qt, de + " = " + mu(a, kq) + "."],
      sai: kieu === 1 ? [{ v: m * n, vi: "Khi nhân hai lũy thừa cùng cơ số, ta cộng các số mũ (không nhân)." }] : kieu === 3 ? [{ v: m + n, vi: "Lũy thừa của lũy thừa thì nhân các số mũ (không cộng)." }] : [{ v: m + n, vi: "Phép chia thì trừ các số mũ." }] };
  } });
  T({ id: "cs-pt-bac-nhat", cap: "CS", lop: [8], mon: "toan", pm: "Toán", ten: "Phương trình bậc nhất một ẩn", yc: "Giải phương trình có ẩn ở cả hai vế.", tao: function (r) {
    var x0 = r.int(-9, 9); if (x0 === 0) x0 = 4; var a = r.int(3, 9), c = r.int(1, a - 1), b = r.int(-15, 15), d = (a - c) * x0 + b, s1 = [], s2 = [];
    if ((d + b) % (a - c) === 0 && b !== 0) s1.push({ v: (d + b) / (a - c), vi: "Khi chuyển một số hạng sang vế kia phải đổi dấu của nó." });
    if ((d - b) % (a + c) === 0) s2.push({ v: (d - b) / (a + c), vi: "Chuyển " + hs1(c) + "x sang vế trái thì thành - " + hs1(c) + "x." });
    return { de: "Giải phương trình: " + a + "x " + dau(b) + " = " + hs1(c) + "x " + dau(d), kieu: "so", dap: x0, nhanDon: "x =", ts: { a: a, b: b, c: c, d: d }, hinh: { loai: "can", a: a, b: b, c: c, d: d },
      goi: ["Đưa các số hạng chứa x về một vế, các số về vế kia. Nhớ đổi dấu khi chuyển vế.", a + "x - " + hs1(c) + "x = " + S(d) + " - " + ngoac(b) + ".", hs1(a - c) + "x = " + S(d - b) + "."],
      giai: ["Chuyển vế: " + a + "x - " + hs1(c) + "x = " + S(d) + " - " + ngoac(b) + ".", "Thu gọn: " + hs1(a - c) + "x = " + S(d - b) + ".", "x = " + S(d - b) + " : " + (a - c) + " = " + S(x0) + ".", "Thử lại: vế trái = " + S(a * x0 + b) + ", vế phải = " + S(c * x0 + d) + "."],
      sai: s1.concat(s2) };
  } });
  T({ id: "cs-he-pt", cap: "CS", lop: [9], mon: "toan", pm: "Toán", ten: "Hệ hai phương trình bậc nhất hai ẩn", yc: "Giải hệ bằng phương pháp cộng đại số.", tao: function (r) {
    var x0, y0, a1, b1, a2, b2;
    do { x0 = r.int(-6, 8); y0 = r.int(-6, 8); a1 = r.int(1, 5); b1 = r.int(1, 5); a2 = r.int(1, 5); b2 = r.pick([-5, -4, -3, -2, -1, 1, 2, 3]); } while (a1 * b2 - a2 * b1 === 0 || x0 === y0);
    var c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0, hy = b1 * a2 - b2 * a1, vy = c1 * a2 - c2 * a1;
    function pt(a, b, c) { return (a === 1 ? "" : a) + "x " + (b < 0 ? "- " : "+ ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "y = " + S(c); }
    return { de: "Giải hệ phương trình:<br>(1) " + pt(a1, b1, c1) + "<br>(2) " + pt(a2, b2, c2), kieu: "cap", nhan: ["x", "y"], dap: [x0, y0], ts: { a1: a1, b1: b1, c1: c1, a2: a2, b2: b2, c2: c2 },
      goi: ["Chọn một ẩn để khử: làm cho hệ số của ẩn đó ở hai phương trình bằng nhau.", "Nhân (1) với " + a2 + ", nhân (2) với " + a1 + ", rồi trừ vế theo vế để khử x.", "Sau khi khử x: " + hs1(hy) + "y = " + S(vy) + "."],
      giai: ["Nhân (1) với " + a2 + " và (2) với " + a1 + ", trừ vế theo vế: " + hs1(hy) + "y = " + S(vy) + ".", "y = " + S(y0) + ".", "Thay vào (1): " + hs1(a1) + "x = " + S(c1) + " - " + ngoac(b1 * y0) + " = " + S(a1 * x0) + ", nên x = " + S(x0) + ".", "Nghiệm của hệ: (x; y) = (" + S(x0) + "; " + S(y0) + ")."],
      sai: [{ v: [y0, x0], vi: "Em nhập ngược thứ tự x và y." }] };
  } });
  T({ id: "cs-ham-bac-nhat", cap: "CS", lop: [8], mon: "toan", pm: "Toán", ten: "Đường thẳng y = ax + b", yc: "Xác định hệ số a, b khi biết hai điểm thuộc đường thẳng.", tao: function (r) {
    var a = r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), b = r.int(-6, 6), x1 = r.int(-3, 2), dx = r.int(1, 4), x2 = x1 + dx, y1 = a * x1 + b, y2 = a * x2 + b;
    return { de: "Đường thẳng y = ax + b đi qua hai điểm A(" + S(x1) + "; " + S(y1) + ") và B(" + S(x2) + "; " + S(y2) + "). Tìm a và b.", kieu: "cap", nhan: ["a", "b"], dap: [a, b], ts: { x1: x1, y1: y1, x2: x2, y2: y2 }, hinh: { loai: "do-thi", kieu: 1, a: a, b: b, diem: [[x1, y1], [x2, y2]] },
      goi: ["Hệ số a cho biết khi x tăng 1 đơn vị thì y thay đổi bao nhiêu.", "Từ A đến B: x tăng " + dx + ", y thay đổi " + S(y2 - y1) + ". Vậy a = " + S(y2 - y1) + " : " + dx + ".", "Thay tọa độ điểm A vào y = ax + b để tìm b."],
      giai: ["a = (" + S(y2) + " - " + ngoac(y1) + ") : (" + S(x2) + " - " + ngoac(x1) + ") = " + S(a) + ".", "Thay A vào: " + S(y1) + " = " + ngoac(a) + " × " + ngoac(x1) + " + b, nên b = " + S(b) + ".", "Đường thẳng: y = " + hs1(a) + "x" + (b ? " " + dau(b) : "") + "."],
      sai: dx !== 1 ? [{ v: [y2 - y1, b], vi: "Hệ số a là độ thay đổi của y chia cho độ thay đổi của x." }] : [] };
  } });
  T({ id: "cs-can", cap: "CS", lop: [9], mon: "toan", pm: "Toán", ten: "Đưa thừa số ra ngoài dấu căn", yc: "Biến đổi căn bậc hai của một tích.", tao: function (r) {
    var k = r.int(2, 9), m = r.pick([2, 3, 5, 6, 7]), N = k * k * m;
    return { de: "Đưa thừa số ra ngoài dấu căn: √" + N + " = k√" + m + ". Tìm k.", kieu: "so", dap: k, nhanDon: "k =", ts: { N: N, m: m },
      goi: ["Tách " + N + " thành tích của một số chính phương và " + m + ".", N + " = " + k * k + " × " + m + ".", "√" + k * k + " = " + k + "."],
      giai: [N + " = " + k * k + " × " + m + ".", "√" + N + " = √" + k * k + " × √" + m + " = " + k + "√" + m + "."],
      sai: [{ v: k * k, vi: "Em đưa cả " + k * k + " ra ngoài. Ra ngoài dấu căn phải là căn bậc hai của nó: √" + k * k + " = " + k + "." }] };
  } });
  T({ id: "cs-pt-bac-hai", cap: "CS", lop: [9], mon: "toan", pm: "Toán", ten: "Phương trình bậc hai một ẩn", yc: "Giải phương trình bậc hai bằng công thức nghiệm hoặc hệ thức Vi-ét.", tao: function (r) {
    var x1, x2; do { x1 = r.int(-9, 8); x2 = r.int(x1 + 1, 9); } while (x1 + x2 === 0 || x1 * x2 === 0);
    var b = -(x1 + x2), c = x1 * x2, D = b * b - 4 * c;
    return { de: "Giải phương trình: x² " + (b === 1 ? "+ x" : b === -1 ? "- x" : dau(b) + "x") + " " + dau(c) + " = 0", kieu: "cap", nhan: ["Nghiệm nhỏ", "Nghiệm lớn"], dap: [x1, x2], ts: { b: b, c: c }, hinh: { loai: "do-thi", kieu: 2, a: 1, b: b, c: c },
      goi: ["Tính Δ = b² - 4ac với a = 1, b = " + S(b) + ", c = " + S(c) + ".", "Δ = " + D + ", √Δ = " + (x2 - x1) + ".", "Hoặc nhẩm theo Vi-ét: tìm hai số có tổng " + S(-b) + " và tích " + S(c) + "."],
      giai: ["Δ = " + ngoac(b) + "² - 4 × " + ngoac(c) + " = " + D + " > 0, √Δ = " + (x2 - x1) + ".", "x₁ = (" + S(-b) + " - " + (x2 - x1) + ") : 2 = " + S(x1) + "; x₂ = (" + S(-b) + " + " + (x2 - x1) + ") : 2 = " + S(x2) + ".", "Kiểm tra bằng Vi-ét: tổng " + S(x1 + x2) + " = -b, tích " + S(c) + " = c."],
      sai: [{ v: [-x2, -x1], vi: "Em nhầm dấu. Theo Vi-ét: x₁ + x₂ = -b và x₁ × x₂ = c." }] };
  } });
  T({ id: "cs-pythagore", cap: "CS", lop: [8], mon: "toan", pm: "Toán", ten: "Định lí Pythagore", yc: "Tính độ dài một cạnh của tam giác vuông.", tao: function (r) {
    var t = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = t[2] > 20 ? 1 : r.int(1, 3), a = t[0] * k, b = t[1] * k, c = t[2] * k, huyen = r.bool();
    return huyen ? { de: "Tam giác vuông có hai cạnh góc vuông dài " + a + " cm và " + b + " cm. Tính độ dài cạnh huyền.", kieu: "so", dap: c, dv: "cm", ts: { a: a, b: b, huyen: true }, hinh: { loai: "tam-giac", a: a, b: b, c: "?" },
      goi: ["Trong tam giác vuông: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.", a + "² + " + b + "² = " + a * a + " + " + b * b + " = " + c * c + ".", "Cạnh huyền = √" + c * c + "."],
      giai: ["c² = " + a + "² + " + b + "² = " + c * c + ".", "c = √" + c * c + " = " + c + " (cm)."], sai: [{ v: a + b, vi: "Định lí Pythagore dùng bình phương các cạnh: c² = a² + b², không phải c = a + b." }] }
      : { de: "Tam giác vuông có cạnh huyền dài " + c + " cm, một cạnh góc vuông dài " + b + " cm. Tính độ dài cạnh góc vuông còn lại.", kieu: "so", dap: a, dv: "cm", ts: { b: b, c: c, huyen: false }, hinh: { loai: "tam-giac", a: "?", b: b, c: c },
        goi: ["a² + b² = c² nên a² = c² - b².", c + "² - " + b + "² = " + c * c + " - " + b * b + " = " + a * a + ".", "a = √" + a * a + "."],
        giai: ["a² = " + c + "² - " + b + "² = " + a * a + ".", "a = √" + a * a + " = " + a + " (cm)."], sai: [{ v: c - b, vi: "Phải lấy hiệu các bình phương rồi khai căn: a² = c² - b²." }] };
  } });
  T({ id: "cs-luong-giac", cap: "CS", lop: [9], mon: "toan", pm: "Toán", lk: "doi", ten: "Đo chiều cao bằng tỉ số lượng giác", yc: "Dùng tan của góc nhọn để tính cạnh trong tình huống thực tế.", tao: function (r) {
    var g = r.pick([30, 45, 60]), d = r.pick([10, 12, 15, 20, 24, 30]), tan = { 30: 0.57735, 45: 1, 60: 1.73205 }[g], sin = { 30: 0.5, 45: 0.70711, 60: 0.86603 }[g], h = tron(d * tan, 1);
    return { de: "Một người đứng cách chân cột cờ " + d + " m, nhìn lên đỉnh cột dưới góc " + g + "° so với phương ngang (bỏ qua chiều cao của mắt). Tính chiều cao cột cờ, làm tròn đến một chữ số thập phân.", kieu: "so", dap: h, lt: 1, dv: "m", ts: { g: g, d: d }, hinh: { loai: "tam-giac", goc: g, ke: d },
      goi: ["Vẽ tam giác vuông: cạnh kề với góc " + g + "° là khoảng cách " + d + " m, cạnh đối là chiều cao cần tìm.", "tan " + g + "° = cạnh đối : cạnh kề.", "Chiều cao = " + d + " × tan " + g + "°, với tan " + g + "° ≈ " + S(tan, 4) + "."],
      giai: ["tan " + g + "° = chiều cao : " + d + ".", "Chiều cao = " + d + " × " + S(tan, 4) + " ≈ " + S(h, 1) + " (m)."],
      sai: [{ v: tron(d * sin, 1), vi: "Cạnh đối và cạnh kề liên hệ với nhau qua tan, không phải sin." }, { v: tron(d / tan, 1), vi: "tan = cạnh đối : cạnh kề, nên cạnh đối = cạnh kề × tan." }] };
  } });
  T({ id: "cs-thong-ke", cap: "CS", lop: [7, 8, 9], mon: "toan", pm: "Toán", lk: "lieu", ten: "Số trung bình và trung vị", yc: "Tính số trung bình, tìm trung vị của một mẫu số liệu nhỏ.", tao: function (r) {
    var n = r.pick([5, 7]), ds = [], i;
    if (r.bool()) {
      for (i = 0; i < n; i++) ds.push(r.int(3, 10));
      var sx = ds.slice().sort(function (a, b) { return a - b; }), tv = sx[(n - 1) / 2], giua = ds[(n - 1) / 2];
      return { de: "Điểm kiểm tra của " + n + " bạn là: " + ds.join("; ") + ". Tìm trung vị của mẫu số liệu.", kieu: "so", dap: tv, ts: { ds: ds, kieu: "tv" }, hinh: { loai: "cham-so", ds: ds },
        goi: ["Trung vị là giá trị đứng giữa khi các số liệu đã được sắp xếp.", "Sắp xếp tăng dần: " + sx.join("; ") + ".", "Có " + n + " số liệu nên trung vị là số thứ " + ((n + 1) / 2) + "."],
        giai: ["Sắp xếp: " + sx.join("; ") + ".", "Số đứng giữa (thứ " + ((n + 1) / 2) + ") là " + tv + ". Trung vị bằng " + tv + "."],
        sai: [{ v: giua, vi: "Phải sắp xếp dãy số theo thứ tự tăng dần trước khi lấy số đứng giữa." }] };
    }
    var m = r.int(5, 8), tong; do { ds = []; tong = 0; for (i = 0; i < n - 1; i++) { var d = r.int(-2, 2); ds.push(m + d); tong += d; } } while (Math.abs(tong) > 3); ds.push(m - tong);
    var s = ds.reduce(function (a, b) { return a + b; }, 0);
    return { de: "Số giờ tự học trong tuần của " + n + " bạn là: " + ds.join("; ") + ". Tính số trung bình.", kieu: "so", dap: m, dv: "giờ", ts: { ds: ds, kieu: "tb" }, hinh: { loai: "cham-so", ds: ds },
      goi: ["Số trung bình = tổng các số liệu chia cho số các số liệu.", "Tổng: " + s + ".", s + " : " + n + "."], giai: ["Tổng: " + ds.join(" + ") + " = " + s + ".", "Số trung bình: " + s + " : " + n + " = " + m + " (giờ)."],
      sai: [{ v: s, vi: "Đó là tổng. Còn phải chia cho số các số liệu." }] };
  } });
  T({ id: "cs-xac-suat", cap: "CS", lop: [8, 9], mon: "toan", pm: "Toán", ten: "Xác suất của biến cố", yc: "Tính xác suất bằng tỉ số giữa số kết quả thuận lợi và số kết quả có thể.", tao: function (r) {
    var d = r.int(1, 7), x = r.int(1, 7), v = r.int(1, 7), n = d + x + v, khong = r.bool(), tl = khong ? d + v : d;
    return { de: "Một hộp có " + d + " viên bi đỏ, " + x + " viên bi xanh và " + v + " viên bi vàng, giống nhau về kích thước. Lấy ngẫu nhiên một viên. Tính xác suất lấy được viên bi " + (khong ? "không phải màu xanh" : "màu đỏ") + " (viết dưới dạng phân số).", kieu: "phanso", dap: ps(tl, n), ts: { d: d, x: x, v: v, khong: khong },
      goi: ["Đếm tổng số viên bi: đó là số kết quả có thể xảy ra.", "Tổng: " + d + " + " + x + " + " + v + " = " + n + ". Số kết quả thuận lợi: " + tl + ".", "Xác suất = số kết quả thuận lợi : số kết quả có thể."],
      giai: ["Số kết quả có thể: " + n + ".", "Số kết quả thuận lợi: " + tl + ".", "Xác suất: " + PS(tl, n) + (ps(tl, n).mau !== n ? " = " + PSo(ps(tl, n)) : "") + "."],
      sai: [{ v: ps(tl, n - tl), vi: "Mẫu số phải là tổng số viên bi trong hộp, kể cả các viên thuận lợi." }] };
  } });
  T({ id: "cs-giam-gia", cap: "CS", lop: [7, 8], mon: "toan", pm: "Toán", lk: "tien", ten: "Giảm giá hai lần liên tiếp", yc: "Tính đúng giá sau hai lần giảm theo phần trăm.", tao: function (r) {
    var P = r.pick([200000, 250000, 400000, 500000, 800000]), k = r.pick([10, 20, 25, 30]), m = r.pick([5, 10, 20]), g1 = P * (100 - k) / 100, g2 = g1 * (100 - m) / 100;
    return { de: "Một chiếc áo giá " + S(P) + " đồng được giảm " + k + "%. Hôm sau cửa hàng giảm thêm " + m + "% trên giá đã giảm. Tính giá cuối cùng của chiếc áo.", kieu: "so", dap: g2, dv: "đồng", ts: { P: P, k: k, m: m },
      goi: ["Tính giá sau lần giảm thứ nhất trước.", "Sau lần 1: " + S(P) + " × " + (100 - k) + "% = " + S(g1) + " đồng.", "Lần 2 giảm " + m + "% của " + S(g1) + " đồng, không phải của giá gốc."],
      giai: ["Sau lần 1: " + S(P) + " × " + S((100 - k) / 100) + " = " + S(g1) + " (đồng).", "Sau lần 2: " + S(g1) + " × " + S((100 - m) / 100) + " = " + S(g2) + " (đồng).", "Tổng cộng giá giảm " + S(tron((1 - g2 / P) * 100, 2)) + "%, ít hơn " + (k + m) + "%."],
      sai: [{ v: P * (100 - k - m) / 100, vi: "Lần giảm thứ hai tính trên giá đã giảm. Giảm " + k + "% rồi " + m + "% không bằng giảm " + (k + m) + "%." }] };
  } });
  T({ id: "cs-toc-do", cap: "CS", lop: [7], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Tốc độ và đổi đơn vị tốc độ", yc: "Tính tốc độ và đổi giữa m/s và km/h.", tao: function (r) {
    var v = r.pick([2, 4, 5, 6, 8, 10, 15, 20]), t = r.pick([5, 10, 20, 25, 40]), s = v * t;
    return { de: "Một vật chuyển động đều đi được " + s + " m trong " + t + " s. Tính tốc độ của vật theo km/h.", kieu: "so", dap: tron(v * 3.6, 1), dv: "km/h", ts: { s: s, t: t },
      goi: ["Tính tốc độ theo m/s trước: v = s : t.", "v = " + s + " : " + t + " = " + v + " m/s.", "1 m/s = 3,6 km/h."],
      giai: ["v = s : t = " + s + " : " + t + " = " + v + " (m/s).", "Đổi: " + v + " × 3,6 = " + S(v * 3.6, 1) + " (km/h)."],
      sai: [{ v: v, vi: "Đó là tốc độ theo m/s. Đổi sang km/h: nhân với 3,6." }, { v: tron(v / 3.6, 2), vi: "Đổi m/s sang km/h là nhân với 3,6, không phải chia." }] };
  } });
  T({ id: "cs-khoi-luong-rieng", cap: "CS", lop: [8], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Khối lượng riêng", yc: "Dùng công thức D = m : V.", tao: function (r) {
    var c = r.pick([{ t: "nhôm", D: 2.7 }, { t: "sắt", D: 7.8 }, { t: "đồng", D: 8.9 }, { t: "chì", D: 11.3 }]), V = r.pick([10, 20, 50, 100, 200]), m = tron(c.D * V, 1), hoiM = r.bool();
    return hoiM ? { de: "Một khối " + c.t + " có thể tích " + V + " cm³. Biết khối lượng riêng của " + c.t + " là " + S(c.D) + " g/cm³. Tính khối lượng của khối " + c.t + ".", kieu: "so", dap: m, dv: "g", ts: { D: c.D, V: V, hoiM: true },
      goi: ["Khối lượng riêng cho biết 1 cm³ chất đó nặng bao nhiêu gam.", "m = D × V.", S(c.D) + " × " + V + "."], giai: ["m = D × V = " + S(c.D) + " × " + V + " = " + S(m) + " (g)."], sai: [{ v: tron(V / c.D, 2), vi: "Tìm khối lượng thì nhân khối lượng riêng với thể tích." }] }
      : { de: "Một vật đặc có khối lượng " + S(m) + " g và thể tích " + V + " cm³. Tính khối lượng riêng của chất làm vật.", kieu: "so", dap: c.D, dv: "g/cm³", ts: { m: m, V: V, hoiM: false },
        goi: ["Khối lượng riêng = khối lượng : thể tích.", S(m) + " : " + V + ".", "So kết quả với bảng: nhôm 2,7; sắt 7,8; đồng 8,9; chì 11,3 (g/cm³)."], giai: ["D = m : V = " + S(m) + " : " + V + " = " + S(c.D) + " (g/cm³).", "Vật làm bằng " + c.t + "."], sai: [{ v: tron(V / m, 3), vi: "Khối lượng riêng = khối lượng : thể tích, không phải ngược lại." }] };
  } });
  T({ id: "cs-ap-suat", cap: "CS", lop: [8], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Áp suất trên mặt bị ép", yc: "Tính áp suất, biết đổi diện tích sang mét vuông.", tao: function (r) {
    var F, Sd; do { F = r.pick([200, 300, 450, 600, 800]); Sd = r.pick([50, 100, 150, 200, 250]); } while (F * 10000 % Sd !== 0);
    var p = F * 10000 / Sd;
    return { de: "Một thùng hàng tác dụng lên mặt sàn nằm ngang một áp lực " + F + " N. Diện tích mặt tiếp xúc với sàn là " + Sd + " cm². Tính áp suất của thùng hàng lên sàn.", kieu: "so", dap: p, dv: "Pa", ts: { F: F, S: Sd },
      goi: ["Áp suất = áp lực : diện tích bị ép, với diện tích tính bằng m².", "Đổi: " + Sd + " cm² = " + S(Sd / 10000) + " m².", "p = " + F + " : " + S(Sd / 10000) + "."],
      giai: ["S = " + Sd + " cm² = " + S(Sd / 10000) + " m².", "p = F : S = " + F + " : " + S(Sd / 10000) + " = " + S(p) + " (Pa)."],
      sai: [{ v: tron(F / Sd, 2), vi: "Diện tích phải đổi từ cm² sang m²: 1 cm² = 0,0001 m²." }] };
  } });
  T({ id: "cs-ohm", cap: "CS", lop: [9], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Đoạn mạch nối tiếp và song song", yc: "Tính điện trở tương đương và cường độ dòng điện mạch chính.", tao: function (r) {
    var nt = r.bool(), c = nt ? [r.pick([2, 4, 6, 10]), r.pick([3, 6, 12, 20])] : r.pick([[6, 3], [12, 6], [20, 30], [10, 15], [4, 12], [30, 15]]), R1 = c[0], R2 = c[1];
    var Rtd = nt ? R1 + R2 : R1 * R2 / (R1 + R2), I = r.pick([0.5, 1, 1.5, 2]), U = Rtd * I, Rsai = nt ? R1 * R2 / (R1 + R2) : R1 + R2;
    return { de: "Hai điện trở R₁ = " + R1 + " Ω và R₂ = " + R2 + " Ω mắc " + (nt ? "nối tiếp" : "song song") + " vào hiệu điện thế " + S(U) + " V. Tính cường độ dòng điện trong mạch chính.", kieu: "so", dap: I, dv: "A", ts: { R1: R1, R2: R2, U: U, nt: nt }, hinh: { loai: "mach", nt: nt, R1: R1, R2: R2, U: U },
      goi: ["Tính điện trở tương đương của đoạn mạch trước.", nt ? "Nối tiếp: R = R₁ + R₂ = " + Rtd + " Ω." : "Song song: R = R₁ × R₂ : (R₁ + R₂) = " + S(Rtd) + " Ω.", "Định luật Ôm: I = U : R."],
      giai: [nt ? "R = R₁ + R₂ = " + R1 + " + " + R2 + " = " + Rtd + " (Ω)." : "R = " + R1 + " × " + R2 + " : (" + R1 + " + " + R2 + ") = " + S(Rtd) + " (Ω).", "I = U : R = " + S(U) + " : " + S(Rtd) + " = " + S(I) + " (A)."],
      sai: [{ v: tron(U / Rsai, 2), vi: nt ? "Hai điện trở mắc nối tiếp: R tương đương = R₁ + R₂." : "Hai điện trở mắc song song: 1/R = 1/R₁ + 1/R₂, điện trở tương đương nhỏ hơn mỗi điện trở thành phần." }] };
  } });
  T({ id: "cs-mol", cap: "CS", lop: [8], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Mol và khối lượng mol", yc: "Chuyển đổi giữa khối lượng và số mol.", tao: function (r) {
    var c = r.pick([{ ct: "H₂O", M: 18, t: "2 × 1 + 16" }, { ct: "CO₂", M: 44, t: "12 + 2 × 16" }, { ct: "NaOH", M: 40, t: "23 + 16 + 1" }, { ct: "CaCO₃", M: 100, t: "40 + 12 + 3 × 16" }, { ct: "H₂SO₄", M: 98, t: "2 × 1 + 32 + 4 × 16" }, { ct: "O₂", M: 32, t: "2 × 16" }, { ct: "CuO", M: 80, t: "64 + 16" }]);
    var n = r.pick([0.1, 0.2, 0.25, 0.5, 1.5, 2]), m = tron(n * c.M, 2), hoiN = r.bool();
    return hoiN ? { de: "Tính số mol có trong " + S(m) + " g " + c.ct + ".", kieu: "so", dap: n, dv: "mol", ts: { M: c.M, m: m, hoiN: true },
      goi: ["Tính khối lượng mol M của " + c.ct + " từ nguyên tử khối.", "M = " + c.t + " = " + c.M + " g/mol.", "n = m : M."], giai: ["M(" + c.ct + ") = " + c.t + " = " + c.M + " (g/mol).", "n = m : M = " + S(m) + " : " + c.M + " = " + S(n) + " (mol)."], sai: [{ v: tron(m * c.M, 2), vi: "Số mol = khối lượng : khối lượng mol." }, { v: tron(c.M / m, 3), vi: "Em chia ngược: lấy khối lượng chia cho khối lượng mol." }] }
      : { de: "Tính khối lượng của " + S(n) + " mol " + c.ct + ".", kieu: "so", dap: m, dv: "g", ts: { M: c.M, n: n, hoiN: false },
        goi: ["Tính khối lượng mol M của " + c.ct + ".", "M = " + c.t + " = " + c.M + " g/mol.", "m = n × M."], giai: ["M(" + c.ct + ") = " + c.t + " = " + c.M + " (g/mol).", "m = n × M = " + S(n) + " × " + c.M + " = " + S(m) + " (g)."], sai: [{ v: tron(n / c.M, 5), vi: "Khối lượng = số mol × khối lượng mol." }] };
  } });
  var PTHH = [
    { ve: [["H₂", { H: 2 }], ["O₂", { O: 2 }]], ph: [["H₂O", { H: 2, O: 1 }]], hs: [2, 1, 2] },
    { ve: [["Al", { Al: 1 }], ["O₂", { O: 2 }]], ph: [["Al₂O₃", { Al: 2, O: 3 }]], hs: [4, 3, 2] },
    { ve: [["Fe", { Fe: 1 }], ["O₂", { O: 2 }]], ph: [["Fe₃O₄", { Fe: 3, O: 4 }]], hs: [3, 2, 1] },
    { ve: [["P", { P: 1 }], ["O₂", { O: 2 }]], ph: [["P₂O₅", { P: 2, O: 5 }]], hs: [4, 5, 2] },
    { ve: [["Na", { Na: 1 }], ["H₂O", { H: 2, O: 1 }]], ph: [["NaOH", { Na: 1, O: 1, H: 1 }], ["H₂", { H: 2 }]], hs: [2, 2, 2, 1] },
    { ve: [["Fe", { Fe: 1 }], ["HCl", { H: 1, Cl: 1 }]], ph: [["FeCl₂", { Fe: 1, Cl: 2 }], ["H₂", { H: 2 }]], hs: [1, 2, 1, 1] },
    { ve: [["Al", { Al: 1 }], ["HCl", { H: 1, Cl: 1 }]], ph: [["AlCl₃", { Al: 1, Cl: 3 }], ["H₂", { H: 2 }]], hs: [2, 6, 2, 3] },
    { ve: [["CH₄", { C: 1, H: 4 }], ["O₂", { O: 2 }]], ph: [["CO₂", { C: 1, O: 2 }], ["H₂O", { H: 2, O: 1 }]], hs: [1, 2, 1, 2] },
    { ve: [["KClO₃", { K: 1, Cl: 1, O: 3 }]], ph: [["KCl", { K: 1, Cl: 1 }], ["O₂", { O: 2 }]], hs: [2, 2, 3] },
    { ve: [["N₂", { N: 2 }], ["H₂", { H: 2 }]], ph: [["NH₃", { N: 1, H: 3 }]], hs: [1, 3, 2] },
    { ve: [["Fe₂O₃", { Fe: 2, O: 3 }], ["CO", { C: 1, O: 1 }]], ph: [["Fe", { Fe: 1 }], ["CO₂", { C: 1, O: 2 }]], hs: [1, 3, 2, 3] },
    { ve: [["C₂H₅OH", { C: 2, H: 6, O: 1 }], ["O₂", { O: 2 }]], ph: [["CO₂", { C: 1, O: 2 }], ["H₂O", { H: 2, O: 1 }]], hs: [1, 3, 2, 3] }
  ];
  T({ id: "cs-can-bang", cap: "CS", lop: [8], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Cân bằng phương trình hóa học", yc: "Đặt hệ số để số nguyên tử mỗi nguyên tố ở hai vế bằng nhau.", tao: function (r) {
    var p = r.pick(PTHH), chat = p.ve.concat(p.ph).map(function (x) { return x[0]; }), kh = p.ve.map(function (x) { return x[0]; }).join(" + ") + " → " + p.ph.map(function (x) { return x[0]; }).join(" + ");
    var ht = p.hs.map(function (h, i) { return (h === 1 ? "" : h) + chat[i]; }), nv = p.ve.length;
    return { de: "Cân bằng phương trình hóa học sau bằng các hệ số nguyên nhỏ nhất:<br><b>" + kh + "</b>", kieu: "heso", nhan: chat, dap: p.hs.slice(), ts: { kh: kh }, hinh: { loai: "pthh", ve: p.ve, ph: p.ph },
      goi: ["Đếm số nguyên tử của từng nguyên tố ở hai vế (bảng đếm bên dưới tự cập nhật).", "Bắt đầu từ nguyên tố có số nguyên tử ở hai vế lệch nhau nhiều nhất; để nguyên tố xuất hiện ở nhiều chất (thường là O hoặc H) lại sau cùng.", "Chỉ thay đổi hệ số đứng trước công thức, không sửa chỉ số trong công thức."],
      giai: ["Chọn hệ số sao cho mỗi nguyên tố có số nguyên tử ở hai vế bằng nhau.", "Phương trình đã cân bằng: " + ht.slice(0, nv).join(" + ") + " → " + ht.slice(nv).join(" + ") + "."], sai: [] };
  } });
  T({ id: "cs-nong-do", cap: "CS", lop: [8], mon: "khtn", pm: "Khoa học tự nhiên", ten: "Nồng độ phần trăm của dung dịch", yc: "Tính C% từ khối lượng chất tan và dung môi.", tao: function (r) {
    var c = r.pick([[10, 200], [20, 200], [15, 150], [25, 500], [40, 400], [20, 100], [5, 50], [30, 150], [25, 125], [12, 150]]), ct = c[0], dd = c[1], C = ct / dd * 100;
    return { de: "Hòa tan hoàn toàn " + ct + " g muối ăn vào " + (dd - ct) + " g nước. Tính nồng độ phần trăm của dung dịch thu được.", kieu: "so", dap: tron(C, 2), dv: "%", ts: { ct: ct, dd: dd },
      goi: ["Khối lượng dung dịch = khối lượng chất tan + khối lượng dung môi.", "m dung dịch = " + ct + " + " + (dd - ct) + " = " + dd + " g.", "C% = m chất tan : m dung dịch × 100%."],
      giai: ["m dung dịch = " + ct + " + " + (dd - ct) + " = " + dd + " (g).", "C% = " + ct + " : " + dd + " × 100% = " + S(tron(C, 2)) + "%."],
      sai: [{ v: tron(ct / (dd - ct) * 100, 2), vi: "Mẫu số là khối lượng dung dịch (chất tan + nước), không phải chỉ khối lượng nước." }] };
  } });

  /* =================== TRUNG HỌC PHỔ THÔNG =================== */
  T({ id: "pt-parabol", cap: "PT", lop: [10], mon: "toan", pm: "Toán", ten: "Đỉnh của parabol", yc: "Tìm tọa độ đỉnh của đồ thị hàm số bậc hai.", tao: function (r) {
    var a = r.pick([1, -1, 2, -2]), h = r.int(-4, 4), k = r.int(-6, 6), b = -2 * a * h, c = a * h * h + k;
    var hs = (a === 1 ? "" : a === -1 ? "-" : a) + "x²" + (b === 0 ? "" : " " + dau(b) + "x") + (c === 0 ? "" : " " + dau(c));
    return { de: "Tìm tọa độ đỉnh của parabol y = " + hs + ".", kieu: "cap", nhan: ["Hoành độ đỉnh", "Tung độ đỉnh"], dap: [h, k], ts: { a: a, b: b, c: c }, hinh: { loai: "do-thi", kieu: 2, a: a, b: b, c: c },
      goi: ["Hoành độ đỉnh: x = -b : (2a).", "x = " + S(-b) + " : " + S(2 * a) + " = " + S(h) + ".", "Thay x = " + S(h) + " vào hàm số để tìm tung độ đỉnh."],
      giai: ["x đỉnh = -b : (2a) = " + S(-b) + " : " + ngoac(2 * a) + " = " + S(h) + ".", "y đỉnh = " + ngoac(a) + " × " + ngoac(h) + "² " + dau(b) + " × " + ngoac(h) + " " + dau(c) + " = " + S(k) + ".", "Đỉnh I(" + S(h) + "; " + S(k) + "). Parabol quay bề lõm " + (a > 0 ? "lên trên" : "xuống dưới") + "."],
      sai: h !== 0 ? [{ v: [-h, a * h * h + b * (-h) + c], vi: "Hoành độ đỉnh là -b : (2a). Em quên dấu trừ." }] : [] };
  } });
  T({ id: "pt-luong-giac", cap: "PT", lop: [10, 11], mon: "toan", pm: "Toán", ten: "Hệ thức lượng giác cơ bản", yc: "Tính cos khi biết sin và khoảng của góc.", tao: function (r) {
    var t = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), dao = r.bool(), p = dao ? t[1] : t[0], k = dao ? t[0] : t[1], q = t[2], tu = r.bool();
    return { de: "Cho sin α = " + PS(p, q) + " và α là góc " + (tu ? "tù (90° < α < 180°)" : "nhọn") + ". Tính cos α (viết dưới dạng phân số).", kieu: "phanso", dap: { tu: tu ? -k : k, mau: q }, ts: { p: p, q: q, tu: tu },
      goi: ["Dùng hệ thức sin²α + cos²α = 1.", "cos²α = 1 - " + PS(p * p, q * q) + " = " + PS(k * k, q * q) + ".", tu ? "Góc tù có cos âm." : "Góc nhọn có cos dương."],
      giai: ["cos²α = 1 - sin²α = 1 - " + PS(p * p, q * q) + " = " + PS(k * k, q * q) + ".", "Vì α là góc " + (tu ? "tù nên cos α < 0" : "nhọn nên cos α > 0") + ": cos α = " + (tu ? "-" : "") + PS(k, q) + "."],
      sai: [{ v: { tu: q - p, mau: q }, vi: "Hệ thức đúng là sin²α + cos²α = 1 (có bình phương), không phải sin α + cos α = 1." }].concat(tu ? [{ v: { tu: k, mau: q }, vi: "Góc tù nằm ở góc phần tư thứ hai nên cos mang dấu âm." }] : []) };
  } });
  T({ id: "pt-cap-so", cap: "PT", lop: [11], mon: "toan", pm: "Toán", ten: "Cấp số cộng và cấp số nhân", yc: "Tìm số hạng tổng quát và tổng n số hạng đầu.", tao: function (r) {
    var kieu = r.pick([1, 2, 3]), u1, d, n;
    if (kieu === 3) { u1 = r.pick([1, 2, 3, 5]); d = r.pick([2, 3, -2]); n = r.int(4, 7); var un = u1 * Math.pow(d, n - 1);
      return { de: "Cấp số nhân (uₙ) có u₁ = " + u1 + ", công bội q = " + S(d) + ". Tính u" + "<sub>" + n + "</sub>.", kieu: "so", dap: un, ts: { u1: u1, q: d, n: n, kieu: 3 },
        goi: ["Mỗi số hạng bằng số hạng đứng trước nhân với công bội.", "uₙ = u₁ × qⁿ⁻¹.", "u<sub>" + n + "</sub> = " + u1 + " × " + ngoac(d) + "<sup>" + (n - 1) + "</sup>."], giai: ["uₙ = u₁ × qⁿ⁻¹.", "u<sub>" + n + "</sub> = " + u1 + " × " + ngoac(d) + "<sup>" + (n - 1) + "</sup> = " + S(un) + "."], sai: [{ v: u1 * Math.pow(d, n), vi: "Từ u₁ đến uₙ chỉ nhân công bội n - 1 lần, nên số mũ là n - 1." }] }; }
    u1 = r.int(-10, 10); d = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6, 7]); n = r.int(8, 20); var uN = u1 + (n - 1) * d, Sn = n * (u1 + uN) / 2;
    return kieu === 1 ? { de: "Cấp số cộng (uₙ) có u₁ = " + S(u1) + ", công sai d = " + S(d) + ". Tính u<sub>" + n + "</sub>.", kieu: "so", dap: uN, ts: { u1: u1, d: d, n: n, kieu: 1 },
      goi: ["Mỗi số hạng bằng số hạng đứng trước cộng với công sai.", "uₙ = u₁ + (n - 1)d.", "u<sub>" + n + "</sub> = " + S(u1) + " + " + (n - 1) + " × " + ngoac(d) + "."], giai: ["uₙ = u₁ + (n - 1)d.", "u<sub>" + n + "</sub> = " + S(u1) + " + " + (n - 1) + " × " + ngoac(d) + " = " + S(uN) + "."], sai: [{ v: u1 + n * d, vi: "Từ u₁ đến uₙ chỉ có n - 1 bước nhảy công sai." }] }
      : { de: "Cấp số cộng (uₙ) có u₁ = " + S(u1) + ", công sai d = " + S(d) + ". Tính tổng " + n + " số hạng đầu.", kieu: "so", dap: Sn, ts: { u1: u1, d: d, n: n, kieu: 2 },
        goi: ["Tìm số hạng thứ " + n + " trước: uₙ = u₁ + (n - 1)d = " + S(uN) + ".", "Tổng n số hạng đầu: Sₙ = n × (u₁ + uₙ) : 2.", "S = " + n + " × (" + S(u1) + " + " + ngoac(uN) + ") : 2."], giai: ["u<sub>" + n + "</sub> = " + S(uN) + ".", "S<sub>" + n + "</sub> = " + n + " × (" + S(u1) + " + " + ngoac(uN) + ") : 2 = " + S(Sn) + "."], sai: [{ v: n * (u1 + uN), vi: "Em quên chia 2 trong công thức tổng." }] };
  } });
  T({ id: "pt-logarit", cap: "PT", lop: [11, 12], mon: "toan", pm: "Toán", ten: "Quy tắc tính lôgarit", yc: "Dùng quy tắc lôgarit của tích và của thương.", tao: function (r) {
    var c = r.pick([[6, 4, 9, "+", 2], [10, 25, 4, "+", 2], [2, 12, 3, "-", 2], [3, 54, 2, "-", 3], [2, 48, 3, "-", 4], [10, 50, 20, "+", 3], [5, 50, 2, "-", 2], [12, 9, 16, "+", 2], [2, 40, 5, "-", 3], [3, 6, 1.5, "+", 2]]);
    var cs = c[0], A = c[1], B = c[2], cong = c[3] === "+", kq = c[4], lg = function (x) { return "log<sub>" + cs + "</sub>" + S(x); }, gop = cong ? A * B : A / B;
    return { de: "Tính: " + lg(A) + (cong ? " + " : " - ") + lg(B), kieu: "so", dap: kq, ts: { cs: cs, A: A, B: B, cong: cong },
      goi: ["Hai lôgarit cùng cơ số " + cs + ". " + (cong ? "Tổng hai lôgarit bằng lôgarit của tích." : "Hiệu hai lôgarit bằng lôgarit của thương."), lg(A) + (cong ? " + " : " - ") + lg(B) + " = " + lg(gop) + ".", S(gop) + " = " + mu(cs, kq) + "."],
      giai: [lg(A) + (cong ? " + " : " - ") + lg(B) + " = log<sub>" + cs + "</sub>(" + S(A) + (cong ? " × " : " : ") + S(B) + ") = " + lg(gop) + ".", lg(gop) + " = log<sub>" + cs + "</sub>" + mu(cs, kq) + " = " + kq + "."], sai: [] };
  } });
  T({ id: "pt-dao-ham", cap: "PT", lop: [11, 12], mon: "toan", pm: "Toán", ten: "Đạo hàm của hàm đa thức", yc: "Tính đạo hàm tại một điểm.", tao: function (r) {
    var a = r.int(1, 3), b = r.int(-4, 4), c = r.int(-6, 6), d = r.int(-9, 9), x0 = r.pick([-2, -1, 1, 2, 3]), kq = 3 * a * x0 * x0 + 2 * b * x0 + c;
    var f = (a === 1 ? "" : a) + "x³" + (b ? " " + hsd(b) + "x²" : "") + (c ? " " + hsd(c) + "x" : "") + (d ? " " + dau(d) : ""), fp = (3 * a) + "x²" + (b ? " " + dau(2 * b) + "x" : "") + (c ? " " + dau(c) : "");
    return { de: "Cho f(x) = " + f + ". Tính f'(" + S(x0) + ").", kieu: "so", dap: kq, ts: { a: a, b: b, c: c, d: d, x0: x0 },
      goi: ["Đạo hàm từng số hạng: (xⁿ)' = n·xⁿ⁻¹; đạo hàm của hằng số bằng 0.", "f'(x) = " + fp + ".", "Thay x = " + S(x0) + " vào f'(x)."],
      giai: ["f'(x) = " + fp + ".", "f'(" + S(x0) + ") = " + (3 * a) + " × " + ngoac(x0) + "²" + (b ? " " + dau(2 * b) + " × " + ngoac(x0) : "") + (c ? " " + dau(c) : "") + " = " + S(kq) + "."],
      sai: [{ v: a * x0 * x0 * x0 + b * x0 * x0 + c * x0 + d, vi: "Đó là giá trị f(x₀). Đề hỏi đạo hàm f'(x₀)." }, { v: a * x0 * x0 + b * x0 + c, vi: "(xⁿ)' = n·xⁿ⁻¹: khi hạ bậc phải nhân thêm số mũ." }] };
  } });
  T({ id: "pt-tich-phan", cap: "PT", lop: [12], mon: "toan", pm: "Toán", ten: "Tích phân của hàm đa thức", yc: "Tính tích phân xác định bằng nguyên hàm.", tao: function (r) {
    var k = r.int(1, 4);
    if (r.bool()) { var a = r.pick([2, 4, 6]), b = r.int(1, 5), kq = a * k * k / 2 + b * k;
      return { de: "Tính tích phân của hàm số f(x) = " + a + "x + " + b + " trên đoạn [0; " + k + "].", kieu: "so", dap: kq, ts: { a: a, b: b, k: k, kieu: 1 }, hinh: { loai: "do-thi", kieu: 1, a: a, b: b, mien: [0, k] },
        goi: ["Tìm một nguyên hàm F(x) của f(x).", "F(x) = " + hs1(a / 2) + "x² + " + hs1(b) + "x.", "Tích phân = F(" + k + ") - F(0)."], giai: ["F(x) = " + hs1(a / 2) + "x² + " + hs1(b) + "x.", "F(" + k + ") - F(0) = " + (a / 2) + " × " + k * k + " + " + b + " × " + k + " = " + kq + "."],
        sai: [{ v: a * k + b, vi: "Đó là giá trị của hàm tại cận trên. Phải tìm nguyên hàm rồi lấy F(" + k + ") - F(0)." }, { v: a * k * k + b * k, vi: "Nguyên hàm của " + a + "x là " + hs1(a / 2) + "x²: khi nâng bậc phải chia cho bậc mới." }] }; }
    var m = r.pick([3, 6]), kq2 = m / 3 * k * k * k;
    return { de: "Tính tích phân của hàm số f(x) = " + m + "x² trên đoạn [0; " + k + "].", kieu: "so", dap: kq2, ts: { m: m, k: k, kieu: 2 },
      goi: ["Nguyên hàm của xⁿ là xⁿ⁺¹ : (n + 1).", "F(x) = " + (m / 3 === 1 ? "" : m / 3) + "x³.", "Tích phân = F(" + k + ") - F(0)."], giai: ["F(x) = " + (m / 3 === 1 ? "" : m / 3) + "x³.", "F(" + k + ") - F(0) = " + (m / 3 === 1 ? "" : (m / 3) + " × ") + k * k * k + " = " + kq2 + "."],
      sai: [{ v: m * k * k, vi: "Đó là giá trị của hàm tại cận trên, chưa phải tích phân." }, { v: m * k * k * k, vi: "Khi nâng bậc từ x² lên x³ phải chia cho 3." }] };
  } });
  T({ id: "pt-xac-suat", cap: "PT", lop: [10, 11], mon: "toan", pm: "Toán", ten: "Xác suất với tổ hợp", yc: "Tính xác suất bằng cách đếm tổ hợp.", tao: function (r) {
    var n = r.int(3, 7), m = r.int(3, 7), tl = C2(m), tong = C2(n + m);
    return { de: "Một tổ có " + n + " bạn nam và " + m + " bạn nữ. Chọn ngẫu nhiên 2 bạn. Tính xác suất để cả hai bạn được chọn đều là nữ (viết dưới dạng phân số).", kieu: "phanso", dap: ps(tl, tong), ts: { n: n, m: m },
      goi: ["Số cách chọn 2 bạn từ " + (n + m) + " bạn là số tổ hợp chập 2 của " + (n + m) + ".", "Số cách chọn 2 bạn bất kì: " + (n + m) + " × " + (n + m - 1) + " : 2 = " + tong + ". Số cách chọn 2 bạn nữ: " + m + " × " + (m - 1) + " : 2 = " + tl + ".", "Xác suất = " + tl + " : " + tong + ", rồi rút gọn."],
      giai: ["Không gian mẫu: C(" + (n + m) + ", 2) = " + tong + ".", "Biến cố thuận lợi: C(" + m + ", 2) = " + tl + ".", "Xác suất: " + PS(tl, tong) + " = " + PSo(ps(tl, tong)) + "."],
      sai: [{ v: ps(m * m, (n + m) * (n + m)), vi: "Chọn 2 bạn khác nhau nên sau khi chọn một bạn nữ, chỉ còn " + (m - 1) + " bạn nữ trong " + (n + m - 1) + " bạn." }] };
  } });
  T({ id: "pt-vecto", cap: "PT", lop: [10], mon: "toan", pm: "Toán", ten: "Tích vô hướng và khoảng cách", yc: "Tính tích vô hướng của hai vectơ, khoảng cách giữa hai điểm.", tao: function (r) {
    if (r.bool()) { var x1 = r.int(-6, 6), y1 = r.int(-6, 6), x2 = r.int(-6, 6), y2 = r.int(-6, 6), kq = x1 * x2 + y1 * y2;
      return { de: "Cho hai vectơ a = (" + S(x1) + "; " + S(y1) + ") và b = (" + S(x2) + "; " + S(y2) + "). Tính tích vô hướng a · b.", kieu: "so", dap: kq, ts: { x1: x1, y1: y1, x2: x2, y2: y2, kieu: 1 },
        goi: ["Nhân hoành độ với hoành độ, tung độ với tung độ.", ngoac(x1) + " × " + ngoac(x2) + " = " + S(x1 * x2) + "; " + ngoac(y1) + " × " + ngoac(y2) + " = " + S(y1 * y2) + ".", "Cộng hai tích vừa tính."], giai: ["a · b = x₁x₂ + y₁y₂.", ngoac(x1) + " × " + ngoac(x2) + " + " + ngoac(y1) + " × " + ngoac(y2) + " = " + S(kq) + "." + (kq === 0 ? " Hai vectơ vuông góc với nhau." : "")],
        sai: [{ v: x1 * y2 + y1 * x2, vi: "Tích vô hướng: hoành độ nhân hoành độ, tung độ nhân tung độ, rồi cộng lại." }] }; }
    var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), ax = r.int(-5, 5), ay = r.int(-5, 5), bx = ax + (r.bool() ? t[0] : -t[0]), by = ay + (r.bool() ? t[1] : -t[1]);
    return { de: "Cho hai điểm A(" + S(ax) + "; " + S(ay) + ") và B(" + S(bx) + "; " + S(by) + "). Tính độ dài đoạn thẳng AB.", kieu: "so", dap: t[2], ts: { ax: ax, ay: ay, bx: bx, by: by, kieu: 2 },
      goi: ["AB² = (x_B - x_A)² + (y_B - y_A)².", "Hiệu hoành độ: " + S(bx - ax) + "; hiệu tung độ: " + S(by - ay) + ".", "AB² = " + t[0] * t[0] + " + " + t[1] * t[1] + " = " + t[2] * t[2] + "."], giai: ["AB² = " + ngoac(bx - ax) + "² + " + ngoac(by - ay) + "² = " + t[2] * t[2] + ".", "AB = √" + t[2] * t[2] + " = " + t[2] + "."],
      sai: [{ v: t[0] + t[1], vi: "Phải bình phương hai hiệu tọa độ, cộng lại rồi khai căn." }] };
  } });
  T({ id: "pt-bdd", cap: "PT", lop: [10], mon: "khtn", pm: "Vật lí", ten: "Chuyển động thẳng biến đổi đều", yc: "Dùng công thức vận tốc và độ dịch chuyển.", tao: function (r) {
    var v0 = r.pick([0, 2, 4, 5, 10]), a = r.pick([1, 2, 3, 4]), t = r.pick([2, 4, 6, 10]), hoiS = r.bool(), s = v0 * t + a * t * t / 2, v = v0 + a * t;
    var dau0 = v0 === 0 ? "Một xe bắt đầu chuyển động từ trạng thái nghỉ" : "Một xe đang chạy với vận tốc " + v0 + " m/s thì tăng tốc";
    return hoiS ? { de: dau0 + ", nhanh dần đều với gia tốc " + a + " m/s². Tính quãng đường xe đi được sau " + t + " s.", kieu: "so", dap: s, dv: "m", ts: { v0: v0, a: a, t: t, hoiS: true },
      goi: ["Chuyển động thẳng nhanh dần đều: s = v₀t + (1/2)at².", "v₀t = " + v0 * t + "; (1/2)at² = 0,5 × " + a + " × " + t * t + " = " + a * t * t / 2 + ".", "Cộng hai phần lại."], giai: ["s = v₀t + (1/2)at².", "s = " + v0 + " × " + t + " + 0,5 × " + a + " × " + t + "² = " + s + " (m)."], sai: [{ v: v0 * t + a * t * t, vi: "Số hạng thứ hai là (1/2)·a·t². Em quên hệ số 1/2." }, { v: v0 * t, vi: "Xe còn tăng tốc nên phải cộng thêm (1/2)at²." }] }
      : { de: dau0 + ", nhanh dần đều với gia tốc " + a + " m/s². Tính vận tốc của xe sau " + t + " s.", kieu: "so", dap: v, dv: "m/s", ts: { v0: v0, a: a, t: t, hoiS: false },
        goi: ["Gia tốc " + a + " m/s² nghĩa là mỗi giây vận tốc tăng thêm " + a + " m/s.", "v = v₀ + at.", v0 + " + " + a + " × " + t + "."], giai: ["v = v₀ + at = " + v0 + " + " + a + " × " + t + " = " + v + " (m/s)."], sai: [{ v: a * t * t / 2 + v0 * t, vi: "Đó là quãng đường. Vận tốc: v = v₀ + at." }] };
  } });
  T({ id: "pt-nem-ngang", cap: "PT", lop: [10], mon: "khtn", pm: "Vật lí", ten: "Chuyển động ném ngang", yc: "Tính thời gian rơi và tầm xa.", tao: function (r) {
    var h = r.pick([5, 20, 45, 80, 125]), t = Math.sqrt(2 * h / 10), v0 = r.pick([5, 8, 10, 12, 15, 20]), hoiL = r.bool();
    return hoiL ? { de: "Một vật được ném ngang từ độ cao " + h + " m với vận tốc ban đầu " + v0 + " m/s. Lấy g = 10 m/s², bỏ qua sức cản không khí. Tính tầm xa của vật.", kieu: "so", dap: v0 * t, dv: "m", ts: { h: h, v0: v0, hoiL: true },
      goi: ["Tách chuyển động thành hai phần: rơi tự do theo phương thẳng đứng và đều theo phương ngang.", "Thời gian rơi: t = √(2h : g) = √(" + 2 * h + " : 10) = " + t + " s.", "Tầm xa: L = v₀ × t."], giai: ["t = √(2h : g) = √" + (2 * h / 10) + " = " + t + " (s).", "L = v₀ × t = " + v0 + " × " + t + " = " + v0 * t + " (m)."], sai: [{ v: v0 * h / 10, vi: "Thời gian rơi là √(2h : g), không phải h : g." }, { v: t, vi: "Đó là thời gian rơi. Tầm xa = v₀ × t." }] }
      : { de: "Một vật rơi tự do từ độ cao " + h + " m. Lấy g = 10 m/s². Tính thời gian rơi.", kieu: "so", dap: t, dv: "s", ts: { h: h, hoiL: false },
        goi: ["Rơi tự do: h = (1/2)gt².", "t² = 2h : g = " + 2 * h + " : 10 = " + (2 * h / 10) + ".", "Khai căn để tìm t."], giai: ["t² = 2h : g = " + (2 * h / 10) + ".", "t = " + t + " (s)."], sai: [{ v: h / 10, vi: "h = (1/2)gt² nên t² = 2h : g, sau đó phải khai căn." }, { v: 2 * h / 10, vi: "Đó là t². Còn phải khai căn bậc hai." }] };
  } });
  T({ id: "pt-newton", cap: "PT", lop: [10], mon: "khtn", pm: "Vật lí", ten: "Định luật II Newton có ma sát", yc: "Tính gia tốc khi có lực kéo và lực ma sát trượt.", tao: function (r) {
    var m = r.pick([2, 4, 5, 10]), mu0 = r.pick([0.1, 0.2, 0.25]), a = r.pick([0.5, 1, 1.5, 2, 3]), F = tron(m * (a + mu0 * 10), 2), Fms = tron(mu0 * m * 10, 2);
    return { de: "Một vật khối lượng " + m + " kg được kéo trên mặt sàn nằm ngang bằng lực " + S(F) + " N theo phương ngang. Hệ số ma sát trượt giữa vật và sàn là " + S(mu0) + ". Lấy g = 10 m/s². Tính gia tốc của vật.", kieu: "so", dap: a, dv: "m/s²", ts: { m: m, mu: mu0, F: F },
      goi: ["Các lực theo phương ngang: lực kéo F và lực ma sát trượt ngược chiều chuyển động.", "Lực ma sát: F_ms = μ × m × g = " + S(mu0) + " × " + m + " × 10 = " + S(Fms) + " N.", "Định luật II Newton: a = (F - F_ms) : m."],
      giai: ["F_ms = μmg = " + S(Fms) + " (N).", "a = (F - F_ms) : m = (" + S(F) + " - " + S(Fms) + ") : " + m + " = " + S(a) + " (m/s²)."],
      sai: [{ v: tron(F / m, 2), vi: "Còn lực ma sát trượt F_ms = μmg ngược chiều chuyển động." }] };
  } });
  T({ id: "pt-dao-dong", cap: "PT", lop: [11], mon: "khtn", pm: "Vật lí", ten: "Chu kì con lắc lò xo", yc: "Tính chu kì dao động của con lắc lò xo.", tao: function (r) {
    var c = r.pick([[0.1, 10], [0.4, 10], [0.25, 100], [0.1, 40], [0.5, 50], [1, 100], [0.9, 10], [0.16, 100], [0.2, 20]]), m = c[0], k = c[1], can = Math.sqrt(m / k), Tt = tron(2 * 3.14 * can, 2);
    return { de: "Con lắc lò xo gồm vật nặng " + S(m) + " kg và lò xo có độ cứng " + k + " N/m. Lấy π ≈ 3,14. Tính chu kì dao động, làm tròn đến hai chữ số thập phân.", kieu: "so", dap: Tt, lt: 2, dv: "s", ts: { m: m, k: k },
      goi: ["Chu kì con lắc lò xo: T = 2π√(m : k).", "m : k = " + S(tron(m / k, 6)) + "; √(m : k) = " + S(tron(can, 4)) + ".", "T = 2 × 3,14 × " + S(tron(can, 4)) + "."],
      giai: ["T = 2π√(m : k) = 2 × 3,14 × √(" + S(m) + " : " + k + ").", "T = 6,28 × " + S(tron(can, 4)) + " ≈ " + S(Tt, 2) + " (s)."],
      sai: [{ v: tron(2 * 3.14 * Math.sqrt(k / m), 2), vi: "T = 2π√(m : k): khối lượng ở tử, độ cứng ở mẫu. Em viết ngược thành tần số góc." }] };
  } });
  T({ id: "pt-mach-kin", cap: "PT", lop: [11], mon: "khtn", pm: "Vật lí", ten: "Định luật Ôm cho toàn mạch", yc: "Tính cường độ dòng điện và hiệu điện thế mạch ngoài.", tao: function (r) {
    var E, rr, I, R; do { E = r.pick([6, 9, 12, 24]); rr = r.pick([0.5, 1, 2]); I = r.pick([0.5, 1, 1.5, 2, 3]); R = E / I - rr; } while (R <= 0 || tron(R, 2) !== R);
    var hoiI = r.bool();
    return hoiI ? { de: "Một nguồn điện có suất điện động " + E + " V, điện trở trong " + S(rr) + " Ω, mắc với điện trở ngoài " + S(R) + " Ω thành mạch kín. Tính cường độ dòng điện trong mạch.", kieu: "so", dap: I, dv: "A", ts: { E: E, r: rr, R: R, hoiI: true },
      goi: ["Nguồn điện có điện trở trong, nó cũng cản trở dòng điện.", "Điện trở toàn mạch: R + r = " + S(R + rr) + " Ω.", "I = E : (R + r)."], giai: ["I = E : (R + r) = " + E + " : " + S(R + rr) + " = " + S(I) + " (A)."], sai: [{ v: tron(E / R, 2), vi: "Định luật Ôm cho toàn mạch: I = E : (R + r). Em bỏ quên điện trở trong." }] }
      : { de: "Một nguồn điện có suất điện động " + E + " V, điện trở trong " + S(rr) + " Ω, mắc với điện trở ngoài " + S(R) + " Ω thành mạch kín. Tính hiệu điện thế giữa hai cực của nguồn.", kieu: "so", dap: tron(I * R, 2), dv: "V", ts: { E: E, r: rr, R: R, hoiI: false },
        goi: ["Tính cường độ dòng điện trước: I = E : (R + r).", "I = " + E + " : " + S(R + rr) + " = " + S(I) + " A.", "Hiệu điện thế mạch ngoài: U = I × R (hoặc U = E - I × r)."], giai: ["I = E : (R + r) = " + S(I) + " (A).", "U = I × R = " + S(I) + " × " + S(R) + " = " + S(tron(I * R, 2)) + " (V)."], sai: [{ v: E, vi: "Hiệu điện thế hai cực nhỏ hơn suất điện động vì có độ giảm thế trên điện trở trong: U = E - I × r." }] };
  } });
  T({ id: "pt-khi", cap: "PT", lop: [12], mon: "khtn", pm: "Vật lí", ten: "Quá trình đẳng tích của khí lí tưởng", yc: "Dùng định luật Charles, nhớ đổi nhiệt độ sang kenvin.", tao: function (r) {
    var c = r.pick([[1.5, 127, 2], [1.5, 327, 3], [2, 177, 3], [1, 327, 2], [2, 327, 4], [1.5, 177, 2.25], [3, 127, 4]]), p1 = c[0], t2 = c[1], p2 = c[2];
    return { de: "Một lượng khí trong bình kín có áp suất " + S(p1) + " atm ở 27 °C. Đun nóng bình đến " + t2 + " °C, thể tích không đổi. Tính áp suất của khí khi đó.", kieu: "so", dap: p2, dv: "atm", ts: { p1: p1, t2: t2 },
      goi: ["Thể tích không đổi: áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.", "Đổi sang kenvin: T₁ = 27 + 273 = 300 K; T₂ = " + t2 + " + 273 = " + (t2 + 273) + " K.", "p₂ = p₁ × T₂ : T₁."],
      giai: ["T₁ = 300 K; T₂ = " + (t2 + 273) + " K.", "p₂ = p₁ × T₂ : T₁ = " + S(p1) + " × " + (t2 + 273) + " : 300 = " + S(p2) + " (atm)."],
      sai: [{ v: tron(p1 * t2 / 27, 2), vi: "Phải dùng nhiệt độ tuyệt đối: T = t + 273. Tỉ số độ C không dùng được." }] };
  } });
  T({ id: "pt-phong-xa", cap: "PT", lop: [12], mon: "khtn", pm: "Vật lí", ten: "Chu kì bán rã", yc: "Tính lượng chất phóng xạ còn lại sau một số chu kì bán rã.", tao: function (r) {
    var c = r.pick([{ t: "iodine-131", T: 8, dv: "ngày" }, { t: "carbon-14", T: 5730, dv: "năm" }, { t: "polonium-210", T: 138, dv: "ngày" }, { t: "caesium-137", T: 30, dv: "năm" }]), m0 = r.pick([80, 160, 200, 400]), k = r.int(1, 4), m = m0 / Math.pow(2, k);
    return { de: "Chất phóng xạ " + c.t + " có chu kì bán rã khoảng " + S(c.T) + " " + c.dv + ". Ban đầu có " + m0 + " g. Sau " + S(c.T * k) + " " + c.dv + ", còn lại bao nhiêu gam " + c.t + " chưa phân rã?", kieu: "so", dap: m, dv: "g", ts: { m0: m0, k: k },
      goi: ["Sau mỗi chu kì bán rã, lượng chất còn lại giảm một nửa.", S(c.T * k) + " " + c.dv + " bằng " + k + " chu kì bán rã.", "m = m₀ : 2<sup>" + k + "</sup>."],
      giai: ["Số chu kì: " + S(c.T * k) + " : " + S(c.T) + " = " + k + ".", "m = " + m0 + " : 2<sup>" + k + "</sup> = " + m0 + " : " + Math.pow(2, k) + " = " + S(m) + " (g)."],
      sai: [{ v: m0 / (2 * k), vi: "Mỗi chu kì giảm một nửa của lượng đang có: sau k chu kì còn m₀ : 2ᵏ, không phải m₀ : (2k)." }, { v: m0 - m, vi: "Đó là lượng đã phân rã. Đề hỏi lượng còn lại." }] };
  } });
  T({ id: "pt-ph", cap: "PT", lop: [11], mon: "khtn", pm: "Hóa học", ten: "pH của dung dịch axit, bazơ mạnh", yc: "Tính pH từ nồng độ ion.", tao: function (r) {
    var c = r.pick([{ ct: "HCl", k: 1, ax: 1 }, { ct: "HCl", k: 2, ax: 1 }, { ct: "HCl", k: 3, ax: 1 }, { ct: "NaOH", k: 1, ax: 0 }, { ct: "NaOH", k: 2, ax: 0 }, { ct: "NaOH", k: 3, ax: 0 }, { ct: "H₂SO₄", k: 2, ax: 1, nd: "0,005", gt: "H₂SO₄ phân li ra 2 ion H⁺ nên [H⁺] = 2 × 0,005 = 0,01 M." }, { ct: "Ba(OH)₂", k: 2, ax: 0, nd: "0,005", gt: "Ba(OH)₂ phân li ra 2 ion OH⁻ nên [OH⁻] = 2 × 0,005 = 0,01 M." }]);
    var nd = c.nd || S(Math.pow(10, -c.k)), pH = c.ax ? c.k : 14 - c.k, ion = c.ax ? "[H⁺]" : "[OH⁻]";
    return { de: "Tính pH của dung dịch " + c.ct + " " + nd + " M ở 25 °C (coi chất điện li hoàn toàn).", kieu: "so", dap: pH, ts: { ct: c.ct, k: c.k, ax: c.ax },
      goi: [c.gt || (c.ct + " điện li hoàn toàn nên " + ion + " = " + nd + " M."), ion + " = 10<sup>-" + c.k + "</sup> M.", c.ax ? "pH = -log[H⁺]." : "pOH = -log[OH⁻] = " + c.k + "; pH = 14 - pOH."],
      giai: [(c.gt || ion + " = " + nd + " M") + " Tức là " + ion + " = 10<sup>-" + c.k + "</sup> M.", c.ax ? "pH = -log[H⁺] = " + c.k + "." : "pOH = " + c.k + ", pH = 14 - " + c.k + " = " + pH + "."],
      sai: c.ax ? [] : [{ v: c.k, vi: "Đó là pOH. Với dung dịch bazơ ở 25 °C: pH = 14 - pOH." }] };
  } });
  var PUH = [
    { pt: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)", cd: [["CH₄(g)", 1, -74.8], ["O₂(g)", 2, 0]], sp: [["CO₂(g)", 1, -393.5], ["H₂O(l)", 2, -285.8]] },
    { pt: "2H₂(g) + O₂(g) → 2H₂O(l)", cd: [["H₂(g)", 2, 0], ["O₂(g)", 1, 0]], sp: [["H₂O(l)", 2, -285.8]] },
    { pt: "CaCO₃(s) → CaO(s) + CO₂(g)", cd: [["CaCO₃(s)", 1, -1206.9]], sp: [["CaO(s)", 1, -635.1], ["CO₂(g)", 1, -393.5]] },
    { pt: "N₂(g) + 3H₂(g) → 2NH₃(g)", cd: [["N₂(g)", 1, 0], ["H₂(g)", 3, 0]], sp: [["NH₃(g)", 2, -45.9]] },
    { pt: "C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)", cd: [["C₂H₅OH(l)", 1, -277.6], ["O₂(g)", 3, 0]], sp: [["CO₂(g)", 2, -393.5], ["H₂O(l)", 3, -285.8]] }
  ];
  T({ id: "pt-enthalpy", cap: "PT", lop: [10], mon: "khtn", pm: "Hóa học", ten: "Biến thiên enthalpy của phản ứng", yc: "Tính biến thiên enthalpy chuẩn từ nhiệt tạo thành.", tao: function (r) {
    var p = r.pick(PUH), tg = function (ds) { return ds.reduce(function (s, x) { return s + x[1] * x[2]; }, 0); }, sp = tron(tg(p.sp), 1), cd = tron(tg(p.cd), 1), kq = tron(sp - cd, 1);
    var bang = p.cd.concat(p.sp).filter(function (x) { return x[2] !== 0; }).map(function (x) { return x[0] + ": " + S(x[2], 1); }).join("; ");
    var kh = function (ds) { return ds.map(function (x) { return (x[1] === 1 ? "" : x[1] + " × ") + ngoac(x[2]); }).join(" + "); };
    var khs = tron(p.sp.reduce(function (s, x) { return s + x[2]; }, 0) - p.cd.reduce(function (s, x) { return s + x[2]; }, 0), 1);
    return { de: "Cho phản ứng: <b>" + p.pt + "</b><br>Nhiệt tạo thành chuẩn (kJ/mol): " + bang + ". Đơn chất bền có nhiệt tạo thành bằng 0. Tính biến thiên enthalpy chuẩn của phản ứng.", kieu: "so", dap: kq, lt: 1, dv: "kJ", ts: { pt: p.pt },
      goi: ["Biến thiên enthalpy = tổng nhiệt tạo thành của sản phẩm - tổng nhiệt tạo thành của chất đầu, có nhân hệ số.", "Tổng của sản phẩm: " + kh(p.sp) + " = " + S(sp, 1) + " kJ.", "Tổng của chất đầu: " + kh(p.cd) + " = " + S(cd, 1) + " kJ."],
      giai: ["Sản phẩm: " + kh(p.sp) + " = " + S(sp, 1) + " (kJ).", "Chất đầu: " + kh(p.cd) + " = " + S(cd, 1) + " (kJ).", "Biến thiên enthalpy: " + S(sp, 1) + " - " + ngoac(cd) + " = " + S(kq, 1) + " (kJ). Phản ứng " + (kq < 0 ? "tỏa nhiệt." : "thu nhiệt.")],
      sai: [{ v: tron(cd - sp, 1), vi: "Lấy tổng của sản phẩm trừ tổng của chất đầu, không phải ngược lại." }, { v: khs, vi: "Phải nhân nhiệt tạo thành của mỗi chất với hệ số của nó trong phương trình." }] };
  } });
  T({ id: "pt-can-bang", cap: "PT", lop: [11], mon: "khtn", pm: "Hóa học", ten: "Hằng số cân bằng", yc: "Viết biểu thức và tính hằng số cân bằng K_C.", tao: function (r) {
    var c = r.pick([[0.1, 0.1, 0.7, 49], [0.2, 0.2, 1, 25], [0.5, 0.5, 2, 16], [0.1, 0.4, 1, 25], [0.2, 0.05, 0.5, 25], [0.25, 0.25, 1.5, 36]]);
    return { de: "Ở một nhiệt độ xác định, phản ứng H₂(g) + I₂(g) ⇌ 2HI(g) đạt trạng thái cân bằng với [H₂] = " + S(c[0]) + " M, [I₂] = " + S(c[1]) + " M, [HI] = " + S(c[2]) + " M. Tính hằng số cân bằng K_C.", kieu: "so", dap: c[3], ts: { a: c[0], b: c[1], c: c[2] },
      goi: ["K_C = tích nồng độ sản phẩm chia tích nồng độ chất đầu, mỗi nồng độ lũy thừa theo hệ số.", "K_C = [HI]² : ([H₂] × [I₂]).", "[HI]² = " + S(tron(c[2] * c[2], 4)) + "; [H₂] × [I₂] = " + S(tron(c[0] * c[1], 4)) + "."],
      giai: ["K_C = [HI]² : ([H₂][I₂]).", "K_C = " + S(tron(c[2] * c[2], 4)) + " : " + S(tron(c[0] * c[1], 4)) + " = " + c[3] + "."],
      sai: [{ v: tron(c[2] / (c[0] * c[1]), 2), vi: "Nồng độ HI phải lũy thừa 2 vì hệ số của HI trong phương trình là 2." }] };
  } });
  T({ id: "pt-ctpt", cap: "PT", lop: [11], mon: "khtn", pm: "Hóa học", ten: "Lập công thức phân tử hợp chất hữu cơ", yc: "Tìm công thức phân tử từ phần trăm khối lượng và phân tử khối.", tao: function (r) {
    var c = r.pick([{ pc: "C 40,00%; H 6,67%; O 53,33%", M: 60, d: "C₂H₄O₂", ch: ["CH₂O", "C₂H₄O₂", "C₃H₆O₃", "C₂H₆O"], tl: "C : H : O = 1 : 2 : 1", dg: "CH₂O (M = 30)" },
      { pc: "C 85,71%; H 14,29%", M: 42, d: "C₃H₆", ch: ["CH₂", "C₂H₄", "C₃H₆", "C₄H₈"], tl: "C : H = 1 : 2", dg: "CH₂ (M = 14)" },
      { pc: "C 52,17%; H 13,04%; O 34,78%", M: 46, d: "C₂H₆O", ch: ["CH₄O", "C₂H₆O", "C₂H₄O₂", "C₃H₈O"], tl: "C : H : O = 2 : 6 : 1", dg: "C₂H₆O (M = 46)" },
      { pc: "C 40,00%; H 6,67%; O 53,33%", M: 180, d: "C₆H₁₂O₆", ch: ["CH₂O", "C₂H₄O₂", "C₃H₆O₃", "C₆H₁₂O₆"], tl: "C : H : O = 1 : 2 : 1", dg: "CH₂O (M = 30)" },
      { pc: "C 92,31%; H 7,69%", M: 78, d: "C₆H₆", ch: ["CH", "C₂H₂", "C₄H₄", "C₆H₆"], tl: "C : H = 1 : 1", dg: "CH (M = 13)" }]);
    return { de: "Một hợp chất hữu cơ có thành phần phần trăm khối lượng: " + c.pc + ". Phân tử khối của hợp chất là " + c.M + ". Công thức phân tử của hợp chất là:", kieu: "chon", chon: c.ch, dap: c.ch.indexOf(c.d), ts: { M: c.M, pc: c.pc },
      goi: ["Chia phần trăm khối lượng của mỗi nguyên tố cho nguyên tử khối (C = 12, H = 1, O = 16) để ra tỉ lệ số nguyên tử.", "Tỉ lệ số nguyên tử: " + c.tl + ". Công thức đơn giản nhất: " + c.dg + ".", "So phân tử khối " + c.M + " với khối lượng của công thức đơn giản nhất để tìm hệ số nhân."],
      giai: ["Tỉ lệ số nguyên tử: " + c.tl + ".", "Công thức đơn giản nhất: " + c.dg + ".", "Phân tử khối " + c.M + " ứng với công thức phân tử " + c.d + "."], sai: [] };
  } });

  /* =================== ĐẠI HỌC =================== */
  T({ id: "dh-dao-ham-rieng", cap: "DH", mon: "toan", pm: "Giải tích", ten: "Đạo hàm riêng", yc: "Tính đạo hàm riêng của hàm hai biến tại một điểm.", tao: function (r) {
    var a = r.int(1, 4), b = r.int(1, 4), c = r.int(-5, 5), x0 = r.pick([-2, -1, 1, 2, 3]), y0 = r.pick([-2, -1, 1, 2, 3]), kq = 2 * a * x0 * y0 + b * y0 * y0;
    return { de: "Cho f(x, y) = " + (a === 1 ? "" : a) + "x²y + " + (b === 1 ? "" : b) + "xy²" + (c ? " " + hsd(c) + "y" : "") + ". Tính ∂f/∂x tại điểm (" + S(x0) + "; " + S(y0) + ").", kieu: "so", dap: kq, ts: { a: a, b: b, c: c, x0: x0, y0: y0 },
      goi: ["Khi lấy đạo hàm riêng theo x, coi y là hằng số.", "∂f/∂x = " + 2 * a + "xy + " + (b === 1 ? "" : b) + "y². Số hạng chỉ chứa y có đạo hàm theo x bằng 0.", "Thay x = " + S(x0) + ", y = " + S(y0) + "."],
      giai: ["∂f/∂x = " + 2 * a + "xy + " + (b === 1 ? "" : b) + "y².", "Tại (" + S(x0) + "; " + S(y0) + "): " + 2 * a + " × " + ngoac(x0) + " × " + ngoac(y0) + " + " + b + " × " + ngoac(y0) + "² = " + S(kq) + "."],
      sai: [{ v: a * x0 * x0 + 2 * b * x0 * y0 + c, vi: "Đó là đạo hàm riêng theo y. Đề hỏi theo x: coi y là hằng số." }] };
  } });
  T({ id: "dh-dinh-thuc", cap: "DH", mon: "toan", pm: "Đại số tuyến tính", ten: "Định thức ma trận", yc: "Tính định thức cấp 2 và cấp 3.", tao: function (r) {
    var e = function () { return r.int(-4, 5); };
    if (r.bool()) { var a = e(), b = e(), c = e(), d = e();
      return { de: "Tính định thức của ma trận A.", kieu: "so", dap: a * d - b * c, ts: { m: [[a, b], [c, d]] }, hinh: { loai: "ma-tran", ds: [{ ten: "A", m: [[a, b], [c, d]] }] },
        goi: ["Định thức cấp 2: tích đường chéo chính trừ tích đường chéo phụ.", "Đường chéo chính: " + ngoac(a) + " × " + ngoac(d) + " = " + S(a * d) + ".", "Đường chéo phụ: " + ngoac(b) + " × " + ngoac(c) + " = " + S(b * c) + "."], giai: ["det A = ad - bc.", "det A = " + S(a * d) + " - " + ngoac(b * c) + " = " + S(a * d - b * c) + "."],
        sai: [{ v: a * d + b * c, vi: "det = ad - bc: phải trừ tích đường chéo phụ." }] }; }
    var m = [[e(), e(), e()], [e(), e(), e()], [e(), e(), e()]], m1 = m[1][1] * m[2][2] - m[1][2] * m[2][1], m2 = m[1][0] * m[2][2] - m[1][2] * m[2][0], m3 = m[1][0] * m[2][1] - m[1][1] * m[2][0], det = m[0][0] * m1 - m[0][1] * m2 + m[0][2] * m3;
    return { de: "Tính định thức của ma trận A.", kieu: "so", dap: det, ts: { m: m }, hinh: { loai: "ma-tran", ds: [{ ten: "A", m: m }] },
      goi: ["Khai triển theo hàng 1: det A = a₁₁M₁₁ - a₁₂M₁₂ + a₁₃M₁₃, với M là định thức con cấp 2.", "M₁₁ = " + S(m1) + "; M₁₂ = " + S(m2) + "; M₁₃ = " + S(m3) + ".", "Chú ý dấu trừ ở số hạng thứ hai."],
      giai: ["M₁₁ = " + S(m1) + "; M₁₂ = " + S(m2) + "; M₁₃ = " + S(m3) + ".", "det A = " + ngoac(m[0][0]) + " × " + ngoac(m1) + " - " + ngoac(m[0][1]) + " × " + ngoac(m2) + " + " + ngoac(m[0][2]) + " × " + ngoac(m3) + " = " + S(det) + "."],
      sai: [{ v: m[0][0] * m1 + m[0][1] * m2 + m[0][2] * m3, vi: "Dấu của các số hạng đan xen: cộng, trừ, cộng." }] };
  } });
  T({ id: "dh-nhan-ma-tran", cap: "DH", mon: "toan", pm: "Đại số tuyến tính", ten: "Nhân hai ma trận", yc: "Tính một phần tử của tích hai ma trận.", tao: function (r) {
    var e = function () { return r.int(-3, 4); }, A = [[e(), e()], [e(), e()]], B = [[e(), e()], [e(), e()]], i = r.int(0, 1), j = 1 - i, kq = A[i][0] * B[0][j] + A[i][1] * B[1][j], nguoc = B[i][0] * A[0][j] + B[i][1] * A[1][j];
    return { de: "Cho hai ma trận A và B. Gọi C = A × B. Tính phần tử c<sub>" + (i + 1) + (j + 1) + "</sub> (hàng " + (i + 1) + ", cột " + (j + 1) + ").", kieu: "so", dap: kq, ts: { A: A, B: B, i: i, j: j }, hinh: { loai: "ma-tran", ds: [{ ten: "A", m: A }, { ten: "B", m: B }] },
      goi: ["Phần tử hàng i, cột j của tích = hàng i của A nhân với cột j của B.", "Hàng " + (i + 1) + " của A: (" + S(A[i][0]) + "; " + S(A[i][1]) + "). Cột " + (j + 1) + " của B: (" + S(B[0][j]) + "; " + S(B[1][j]) + ").", "Nhân từng cặp tương ứng rồi cộng lại."],
      giai: ["c<sub>" + (i + 1) + (j + 1) + "</sub> = " + ngoac(A[i][0]) + " × " + ngoac(B[0][j]) + " + " + ngoac(A[i][1]) + " × " + ngoac(B[1][j]) + " = " + S(kq) + "."],
      sai: [{ v: nguoc, vi: "Phép nhân ma trận không giao hoán: lấy hàng của A nhân với cột của B, không phải ngược lại." }, { v: A[i][j] * B[i][j], vi: "Không nhân từng phần tử cùng vị trí. Lấy cả hàng của A nhân với cả cột của B." }] };
  } });
  T({ id: "dh-bayes", cap: "DH", mon: "toan", pm: "Xác suất", lk: "lieu", ten: "Công thức Bayes với xét nghiệm", yc: "Tính xác suất có điều kiện theo chiều ngược.", tao: function (r) {
    var p, se, sp, td, gd; do { p = r.pick([1, 2, 5, 10]); se = r.pick([90, 95, 99]); sp = r.pick([90, 95]); td = p * se; gd = (100 - p) * (100 - sp); } while (sat(td / (td + gd) * 100, 1));
    var kq = tron(td / (td + gd) * 100, 1);
    return { de: "Một bệnh có tỉ lệ mắc " + p + "% trong dân số. Một xét nghiệm cho kết quả dương tính ở " + se + "% người có bệnh (độ nhạy) và âm tính ở " + sp + "% người không có bệnh (độ đặc hiệu). Một người có kết quả dương tính. Xác suất người đó thực sự có bệnh là bao nhiêu phần trăm? Làm tròn đến một chữ số thập phân.", kieu: "so", dap: kq, lt: 1, dv: "%", ts: { p: p, se: se, sp: sp }, hinh: { loai: "cay-tan-so", p: p, se: se, sp: sp },
      goi: ["Hình dung 10 000 người. Có bao nhiêu người có bệnh, bao nhiêu người không?", "Dương tính thật: " + S(p * 100) + " × " + se + "% = " + S(td) + " người. Dương tính giả: " + S((100 - p) * 100) + " × " + (100 - sp) + "% = " + S(gd) + " người.", "Xác suất cần tìm = dương tính thật : tổng số người dương tính."],
      giai: ["Trong 10 000 người: " + S(p * 100) + " người có bệnh, " + S((100 - p) * 100) + " người không có bệnh.", "Dương tính thật: " + S(td) + "; dương tính giả: " + S(gd) + ".", "P(có bệnh | dương tính) = " + S(td) + " : (" + S(td) + " + " + S(gd) + ") ≈ " + S(kq, 1) + "%."],
      sai: [{ v: se, vi: "Độ nhạy là P(dương tính | có bệnh). Đề hỏi chiều ngược lại, phải tính cả những người khỏe bị dương tính giả." }] };
  } });
  T({ id: "dh-ky-vong", cap: "DH", mon: "toan", pm: "Xác suất", ten: "Kỳ vọng của biến ngẫu nhiên rời rạc", yc: "Tính kỳ vọng từ bảng phân phối.", tao: function (r) {
    var pp = r.pick([[0.2, 0.5, 0.3], [0.1, 0.6, 0.3], [0.25, 0.5, 0.25], [0.4, 0.4, 0.2]]), x = [r.int(-2, 3), r.int(4, 8), r.int(10, 20)], E = tron(x[0] * pp[0] + x[1] * pp[1] + x[2] * pp[2], 2), tb = tron((x[0] + x[1] + x[2]) / 3, 2);
    return { de: "Biến ngẫu nhiên X nhận các giá trị " + x.map(function (v) { return S(v); }).join("; ") + " với xác suất tương ứng " + pp.map(function (v) { return S(v); }).join("; ") + ". Tính kỳ vọng E(X).", kieu: "so", dap: E, ts: { x: x, p: pp },
      goi: ["Kỳ vọng là trung bình có trọng số: mỗi giá trị nhân với xác suất của nó.", x.map(function (v, i) { return ngoac(v) + " × " + S(pp[i]) + " = " + S(tron(v * pp[i], 2)); }).join("; ") + ".", "Cộng ba tích lại."],
      giai: ["E(X) = " + x.map(function (v, i) { return ngoac(v) + " × " + S(pp[i]); }).join(" + ") + ".", "E(X) = " + S(E) + "."],
      sai: [{ v: tb, vi: "Kỳ vọng là trung bình có trọng số theo xác suất, không phải trung bình cộng đơn giản của các giá trị." }] };
  } });
  T({ id: "dh-ktc", cap: "DH", mon: "toan", pm: "Thống kê", ten: "Khoảng tin cậy cho trung bình", yc: "Tính khoảng tin cậy 95% khi biết độ lệch chuẩn tổng thể.", tao: function (r) {
    var xb = r.int(50, 80), sg, n, se; do { sg = r.pick([4, 5, 6, 8, 10]); n = r.pick([16, 25, 36, 64, 100]); se = sg / Math.sqrt(n); } while (sat(1.96 * se, 2));
    var bt = tron(xb + 1.96 * se, 2);
    return { de: "Một mẫu ngẫu nhiên gồm " + n + " quan sát có trung bình mẫu " + xb + ". Độ lệch chuẩn tổng thể là " + sg + ". Tính cận trên của khoảng tin cậy 95% cho trung bình tổng thể (z = 1,96), làm tròn đến hai chữ số thập phân.", kieu: "so", dap: bt, lt: 2, ts: { xb: xb, sg: sg, n: n },
      goi: ["Khoảng tin cậy: trung bình mẫu ± z × sai số chuẩn.", "Sai số chuẩn = σ : √n = " + sg + " : " + Math.sqrt(n) + " = " + S(tron(se, 4)) + ".", "Biên sai số = 1,96 × " + S(tron(se, 4)) + " = " + S(tron(1.96 * se, 4)) + "."],
      giai: ["Sai số chuẩn: " + sg + " : √" + n + " = " + S(tron(se, 4)) + ".", "Biên sai số: 1,96 × " + S(tron(se, 4)) + " = " + S(tron(1.96 * se, 4)) + ".", "Cận trên: " + xb + " + " + S(tron(1.96 * se, 4)) + " ≈ " + S(bt, 2) + ". (Cận dưới: " + S(tron(xb - 1.96 * se, 2), 2) + ".)"],
      sai: [{ v: tron(xb + 1.96 * sg, 2), vi: "Sai số chuẩn của trung bình mẫu là σ : √n, không phải σ." }, { v: tron(xb + 1.96 * sg / n, 2), vi: "Chia cho căn bậc hai của n, không phải chia cho n." }] };
  } });
  T({ id: "dh-lai-kep", cap: "DH", mon: "xahoi", pm: "Tài chính", lk: "tien", ten: "Giá trị tương lai với lãi kép", yc: "Tính giá trị tương lai của một khoản tiền.", tao: function (r) {
    var PV, rr, n; do { PV = r.pick([50, 100, 200, 500]); rr = r.pick([5, 6, 8, 10]); n = r.pick([2, 3, 5]); } while (sat(PV * Math.pow(1 + rr / 100, n), 2));
    var FV = tron(PV * Math.pow(1 + rr / 100, n), 2);
    return { de: "Gửi " + PV + " triệu đồng với lãi suất " + rr + "% một năm, lãi nhập gốc hằng năm. Sau " + n + " năm nhận được tổng cộng bao nhiêu triệu đồng? Làm tròn đến hai chữ số thập phân.", kieu: "so", dap: FV, lt: 2, dv: "triệu đồng", ts: { PV: PV, r: rr, n: n },
      goi: ["Lãi kép: tiền lãi mỗi năm được cộng vào gốc để tính lãi năm sau.", "Sau mỗi năm số tiền nhân với (1 + " + S(rr / 100) + ") = " + S(1 + rr / 100) + ".", "FV = " + PV + " × " + S(1 + rr / 100) + "<sup>" + n + "</sup>."],
      giai: ["FV = PV × (1 + r)ⁿ.", "FV = " + PV + " × " + S(1 + rr / 100) + "<sup>" + n + "</sup> ≈ " + S(FV, 2) + " (triệu đồng)."],
      sai: [{ v: tron(PV * (1 + rr / 100 * n), 2), vi: "Đó là lãi đơn. Lãi kép: tiền lãi mỗi kì được nhập vào gốc để tính lãi kì sau." }] };
  } });
  T({ id: "dh-npv", cap: "DH", mon: "xahoi", pm: "Tài chính", lk: "tien", ten: "Giá trị hiện tại ròng (NPV)", yc: "Chiết khấu dòng tiền và ra quyết định đầu tư.", tao: function (r) {
    var hs = 1 / 1.1 + 1 / 1.21 + 1 / 1.331, C0, CF; do { C0 = r.pick([100, 150, 200]); CF = r.pick([50, 60, 80, 100]); } while (sat(CF * hs, 2));
    var npv = tron(-C0 + CF * hs, 2);
    return { de: "Một dự án cần vốn đầu tư ban đầu " + C0 + " triệu đồng và mang lại " + CF + " triệu đồng vào cuối mỗi năm trong 3 năm. Với lãi suất chiết khấu 10% một năm, tính NPV của dự án (triệu đồng), làm tròn đến hai chữ số thập phân.", kieu: "so", dap: npv, lt: 2, dv: "triệu đồng", ts: { C0: C0, CF: CF },
      goi: ["Tiền nhận ở tương lai phải quy về hiện tại: chia cho (1 + r)ᵗ.", "Giá trị hiện tại của ba khoản: " + CF + " : 1,1 + " + CF + " : 1,21 + " + CF + " : 1,331 ≈ " + S(tron(CF * hs, 2), 2) + ".", "NPV = tổng giá trị hiện tại - vốn đầu tư ban đầu."],
      giai: ["PV = " + S(tron(CF / 1.1, 2), 2) + " + " + S(tron(CF / 1.21, 2), 2) + " + " + S(tron(CF / 1.331, 2), 2) + " ≈ " + S(tron(CF * hs, 2), 2) + ".", "NPV = " + S(tron(CF * hs, 2), 2) + " - " + C0 + " = " + S(npv, 2) + " (triệu đồng).", npv > 0 ? "NPV dương: dự án tạo thêm giá trị ở mức chiết khấu 10%." : "NPV âm: ở mức chiết khấu 10%, dự án không bù được vốn."],
      sai: [{ v: -C0 + 3 * CF, vi: "Chưa chiết khấu. Một đồng nhận sau 3 năm có giá trị hiện tại nhỏ hơn một đồng hôm nay." }] };
  } });
  T({ id: "dh-co-gian", cap: "DH", mon: "xahoi", pm: "Kinh tế học", ten: "Độ co giãn của cầu theo giá", yc: "Tính và diễn giải độ co giãn.", tao: function (r) {
    var c = r.pick([[10, 12, 100, 80], [20, 25, 200, 180], [50, 45, 400, 480], [8, 10, 500, 450], [40, 50, 120, 90], [100, 110, 50, 40], [25, 30, 80, 72]]), dP = (c[1] - c[0]) / c[0] * 100, dQ = (c[3] - c[2]) / c[2] * 100, E = tron(dQ / dP, 2);
    return { de: "Giá một mặt hàng " + (c[1] > c[0] ? "tăng từ " + c[0] + " lên " : "giảm từ " + c[0] + " xuống ") + c[1] + " nghìn đồng thì lượng cầu " + (c[3] > c[2] ? "tăng từ " + c[2] + " lên " : "giảm từ " + c[2] + " xuống ") + c[3] + " đơn vị. Tính độ co giãn của cầu theo giá (lấy mức ban đầu làm gốc).", kieu: "so", dap: E, ts: { c: c },
      goi: ["Độ co giãn = phần trăm thay đổi của lượng cầu : phần trăm thay đổi của giá.", "Giá thay đổi " + S(tron(dP, 2)) + "%; lượng cầu thay đổi " + S(tron(dQ, 2)) + "%.", "Chia hai con số phần trăm cho nhau, giữ nguyên dấu."],
      giai: ["%ΔP = (" + c[1] + " - " + c[0] + ") : " + c[0] + " = " + S(tron(dP, 2)) + "%.", "%ΔQ = (" + c[3] + " - " + c[2] + ") : " + c[2] + " = " + S(tron(dQ, 2)) + "%.", "E = " + S(tron(dQ, 2)) + " : " + ngoac(tron(dP, 2)) + " = " + S(E) + ". Trị tuyệt đối " + (Math.abs(E) > 1 ? "lớn hơn 1: cầu co giãn nhiều." : Math.abs(E) < 1 ? "nhỏ hơn 1: cầu ít co giãn." : "bằng 1: co giãn đơn vị.")],
      sai: [{ v: tron(dP / dQ, 2), vi: "Độ co giãn = % thay đổi của lượng cầu : % thay đổi của giá. Em chia ngược." }] };
  } });
  T({ id: "dh-nhi-phan", cap: "DH", mon: "tin", pm: "Tin học", lk: "may", ten: "Đổi hệ thập phân và hệ nhị phân", yc: "Đổi một số giữa hệ 10 và hệ 2.", tao: function (r) {
    var n = r.int(9, 60), bin = n.toString(2), buoc = [], x = n; while (x > 0) { buoc.push(x + " : 2 = " + Math.floor(x / 2) + " dư " + (x % 2)); x = Math.floor(x / 2); }
    if (r.bool()) return { de: "Đổi số " + n + " (hệ thập phân) sang hệ nhị phân.", kieu: "chu", dap: bin, ts: { n: n, xuoi: true },
      goi: ["Chia liên tiếp cho 2 và ghi lại số dư.", buoc.slice(0, 2).join("; ") + "; ...", "Đọc các số dư từ dưới lên (số dư cuối cùng là bit cao nhất)."], giai: [buoc.join("; ") + ".", "Đọc số dư từ dưới lên: " + bin + "."],
      sai: [{ v: bin.split("").reverse().join(""), vi: "Các số dư phải đọc từ dưới lên: số dư cuối cùng là bit cao nhất." }] };
    var vt = bin.split("").map(function (b, i) { return b === "1" ? Math.pow(2, bin.length - 1 - i) : 0; }).filter(function (v) { return v; });
    return { de: "Đổi số nhị phân " + bin + " sang hệ thập phân.", kieu: "so", dap: n, ts: { n: n, xuoi: false },
      goi: ["Mỗi vị trí ứng với một lũy thừa của 2, tính từ phải sang trái: 1, 2, 4, 8, 16, 32...", "Chỉ cộng các lũy thừa ở vị trí có bit 1.", vt.join(" + ") + "."], giai: ["Các vị trí có bit 1 ứng với: " + vt.join(", ") + ".", vt.join(" + ") + " = " + n + "."], sai: [] };
  } });
  T({ id: "dh-vong-lap", cap: "DH", mon: "tin", pm: "Tin học", lk: "may", ten: "Đếm số bước của vòng lặp", yc: "Đếm chính xác số lần thực hiện lệnh trong vòng lặp.", tao: function (r) {
    var k = r.pick([1, 2, 3]), n, m;
    if (k === 1) { n = r.int(5, 30); return { de: "Đoạn chương trình sau thực hiện lệnh <b>đếm = đếm + 1</b> bao nhiêu lần?<pre>với i từ 1 đến " + n + ":\n    với j từ 1 đến i:\n        đếm = đếm + 1</pre>", kieu: "so", dap: n * (n + 1) / 2, ts: { k: 1, n: n },
      goi: ["Vòng trong chạy i lần, và i thay đổi theo vòng ngoài.", "Tổng số lần: 1 + 2 + 3 + ... + " + n + ".", "Tổng n số tự nhiên đầu tiên = n × (n + 1) : 2."], giai: ["Số lần = 1 + 2 + ... + " + n + ".", n + " × " + (n + 1) + " : 2 = " + n * (n + 1) / 2 + ". Độ phức tạp cỡ n²."], sai: [{ v: n * n, vi: "Vòng trong chỉ chạy i lần, không phải " + n + " lần." }] }; }
    if (k === 2) { n = r.int(4, 20); m = r.int(3, 15); return { de: "Đoạn chương trình sau thực hiện lệnh <b>đếm = đếm + 1</b> bao nhiêu lần?<pre>với i từ 1 đến " + n + ":\n    với j từ 1 đến " + m + ":\n        đếm = đếm + 1</pre>", kieu: "so", dap: n * m, ts: { k: 2, n: n, m: m },
      goi: ["Mỗi lần lặp của vòng ngoài, vòng trong chạy trọn " + m + " lần.", "Vòng ngoài chạy " + n + " lần.", n + " × " + m + "."], giai: ["Số lần = " + n + " × " + m + " = " + n * m + "."], sai: [{ v: n + m, vi: "Hai vòng lồng nhau thì nhân số lần lặp, không cộng." }] }; }
    var e = r.int(4, 10); n = Math.pow(2, e);
    return { de: "Đoạn chương trình sau thực hiện lệnh <b>đếm = đếm + 1</b> bao nhiêu lần?<pre>i = " + n + "\nkhi i > 1:\n    i = i chia nguyên cho 2\n    đếm = đếm + 1</pre>", kieu: "so", dap: e, ts: { k: 3, n: n },
      goi: ["Mỗi lần lặp, i giảm còn một nửa.", "Cần chia đôi bao nhiêu lần để từ " + n + " về 1?", n + " = 2<sup>" + e + "</sup>."], giai: [n + " = 2<sup>" + e + "</sup> nên cần " + e + " lần chia đôi để về 1.", "Số lần = " + e + ". Độ phức tạp cỡ log₂ n."], sai: [{ v: n / 2, vi: "i giảm một nửa mỗi lần chứ không giảm 2 đơn vị." }] };
  } });

  /* =================== SAU ĐẠI HỌC =================== */
  T({ id: "sd-co-mau", cap: "SD", mon: "bacsau", pm: "Phương pháp nghiên cứu", ten: "Cỡ mẫu ước lượng một tỉ lệ", yc: "Tính cỡ mẫu tối thiểu cho khảo sát.", tao: function (r) {
    var p = r.pick([0.5, 0.3, 0.2]), e = r.pick([0.05, 0.04, 0.03, 0.1]), tho = 1.96 * 1.96 * p * (1 - p) / (e * e), n = Math.ceil(tron(tho, 6));
    return { de: "Cần ước lượng một tỉ lệ trong tổng thể rất lớn với độ tin cậy 95% (z = 1,96) và sai số cho phép " + S(e * 100) + " điểm phần trăm. Tỉ lệ dự kiến p = " + S(p) + ". Tính cỡ mẫu tối thiểu.", kieu: "so", dap: n, ts: { p: p, e: e },
      goi: ["Công thức: n = z² × p × (1 - p) : e².", "z² = 3,8416; p(1 - p) = " + S(tron(p * (1 - p), 4)) + "; e² = " + S(tron(e * e, 6)) + ".", "Kết quả thô " + S(tron(tho, 2)) + " phải làm tròn lên số nguyên."],
      giai: ["n = 3,8416 × " + S(tron(p * (1 - p), 4)) + " : " + S(tron(e * e, 6)) + " = " + S(tron(tho, 2)) + ".", "Làm tròn lên: n = " + n + ". Cỡ mẫu luôn làm tròn lên để sai số không vượt mức cho phép."],
      sai: [{ v: Math.floor(tron(tho, 6)), vi: "Cỡ mẫu luôn làm tròn lên, kể cả khi phần thập phân nhỏ." }, { v: Math.ceil(1.96 * 1.96 * p * (1 - p) / e), vi: "Sai số e phải được bình phương." }] };
  } });
  T({ id: "sd-cohen-d", cap: "SD", mon: "bacsau", pm: "Phương pháp nghiên cứu", ten: "Cỡ hiệu ứng Cohen d", yc: "Tính và diễn giải cỡ hiệu ứng giữa hai nhóm.", tao: function (r) {
    var s, dM, sp, M2 = r.int(50, 70); do { s = r.pick([[6, 8], [3, 4], [5, 5], [10, 10], [9, 12]]); dM = r.pick([2, 3, 4, 5, 6, 8]); sp = Math.sqrt((s[0] * s[0] + s[1] * s[1]) / 2); } while (sat(dM / sp, 2));
    var M1 = M2 + dM, d = tron(dM / sp, 2);
    return { de: "Nhóm thực nghiệm có điểm trung bình " + M1 + " (độ lệch chuẩn " + s[0] + "), nhóm đối chứng có điểm trung bình " + M2 + " (độ lệch chuẩn " + s[1] + "). Hai nhóm cùng cỡ mẫu. Tính cỡ hiệu ứng Cohen d, làm tròn đến hai chữ số thập phân.", kieu: "so", dap: d, lt: 2, ts: { M1: M1, M2: M2, s: s },
      goi: ["d = hiệu hai trung bình : độ lệch chuẩn gộp.", "Độ lệch chuẩn gộp (hai nhóm cùng cỡ) = √((s₁² + s₂²) : 2) = √" + S(tron((s[0] * s[0] + s[1] * s[1]) / 2, 2)) + " ≈ " + S(tron(sp, 3)) + ".", "d = " + dM + " : " + S(tron(sp, 3)) + "."],
      giai: ["Độ lệch chuẩn gộp: √((" + s[0] * s[0] + " + " + s[1] * s[1] + ") : 2) ≈ " + S(tron(sp, 3)) + ".", "d = (" + M1 + " - " + M2 + ") : " + S(tron(sp, 3)) + " ≈ " + S(d, 2) + ".", "Theo quy ước của Cohen: quanh 0,2 là nhỏ, 0,5 là trung bình, 0,8 là lớn. Cần diễn giải thêm theo bối cảnh nghiên cứu."],
      sai: s[0] !== s[1] ? [{ v: tron(dM / s[0], 2), vi: "Mẫu số là độ lệch chuẩn gộp của hai nhóm, không phải độ lệch chuẩn của một nhóm." }] : [{ v: tron(dM / (s[0] * s[0]), 2), vi: "Chia cho độ lệch chuẩn, không phải phương sai." }] };
  } });
  T({ id: "sd-hoi-quy", cap: "SD", mon: "bacsau", pm: "Phương pháp nghiên cứu", lk: "lieu", ten: "Hồi quy tuyến tính đơn", yc: "Ước lượng hệ số góc và hệ số chặn bằng bình phương tối thiểu.", tao: function (r) {
    var b = r.pick([-3, -2, 2, 3, 4, 5]), a = r.int(-5, 10), e = r.pick([[1, -2, 2, -2, 1], [-1, 2, -2, 2, -1], [1, -1, 0, -1, 1], [-2, 1, 2, 1, -2]]), xs = [1, 2, 3, 4, 5], ys = xs.map(function (x, i) { return a + b * x + e[i]; });
    var yb = ys.reduce(function (s, v) { return s + v; }, 0) / 5, Sxy = xs.reduce(function (s, x, i) { return s + (x - 3) * (ys[i] - yb); }, 0);
    return { de: "Cho 5 cặp quan sát (x; y): " + xs.map(function (x, i) { return "(" + x + "; " + S(ys[i]) + ")"; }).join(", ") + ". Ước lượng đường hồi quy y = a + bx bằng phương pháp bình phương tối thiểu.", kieu: "cap", nhan: ["Hệ số góc b", "Hệ số chặn a"], dap: [b, tron(yb - b * 3, 4)], ts: { xs: xs, ys: ys }, hinh: { loai: "tan-xa", xs: xs, ys: ys },
      goi: ["b = Sxy : Sxx, với Sxy = Σ(x - x̄)(y - ȳ) và Sxx = Σ(x - x̄)².", "x̄ = 3; ȳ = " + S(tron(yb, 2)) + "; Sxx = 4 + 1 + 0 + 1 + 4 = 10; Sxy = " + S(tron(Sxy, 2)) + ".", "a = ȳ - b × x̄."],
      giai: ["x̄ = 3; ȳ = " + S(tron(yb, 2)) + ".", "Sxx = 10; Sxy = " + S(tron(Sxy, 2)) + "; b = " + S(tron(Sxy, 2)) + " : 10 = " + S(b) + ".", "a = ȳ - b × x̄ = " + S(tron(yb, 2)) + " - " + ngoac(b) + " × 3 = " + S(tron(yb - b * 3, 4)) + "."],
      sai: [{ v: [tron(yb - b * 3, 4), b], vi: "Em nhập ngược: ô thứ nhất là hệ số góc b, ô thứ hai là hệ số chặn a." }] };
  } });
  T({ id: "sd-z-test", cap: "SD", mon: "bacsau", pm: "Phương pháp nghiên cứu", ten: "Kiểm định z cho trung bình", yc: "Tính thống kê kiểm định và nêu kết luận.", tao: function (r) {
    var mu0 = r.pick([50, 100, 500]), sg, n, z, xb; do { sg = r.pick([10, 15, 20, 50]); n = r.pick([25, 36, 64, 100]); z = r.pick([1.2, 1.5, 2, 2.4, 2.5, 3]); xb = mu0 + z * sg / Math.sqrt(n); } while (Math.abs(xb - tron(xb, 2)) > 1e-9);
    xb = tron(xb, 2);
    return { de: "Giả thuyết H₀: trung bình tổng thể bằng " + mu0 + ". Mẫu " + n + " quan sát cho trung bình " + S(xb) + "; độ lệch chuẩn tổng thể là " + sg + ". Tính thống kê z.", kieu: "so", dap: z, lt: 2, ts: { mu0: mu0, sg: sg, n: n, xb: xb },
      goi: ["z = (trung bình mẫu - giá trị giả thuyết) : sai số chuẩn.", "Sai số chuẩn = σ : √n = " + sg + " : " + Math.sqrt(n) + " = " + S(tron(sg / Math.sqrt(n), 4)) + ".", "z = (" + S(xb) + " - " + mu0 + ") : " + S(tron(sg / Math.sqrt(n), 4)) + "."],
      giai: ["Sai số chuẩn: " + S(tron(sg / Math.sqrt(n), 4)) + ".", "z = " + S(tron(xb - mu0, 4)) + " : " + S(tron(sg / Math.sqrt(n), 4)) + " = " + S(z) + ".", "Kiểm định hai phía ở mức ý nghĩa 5% (ngưỡng 1,96): " + (z > 1.96 ? "bác bỏ H₀." : "chưa đủ căn cứ bác bỏ H₀.")],
      sai: [{ v: tron((xb - mu0) / sg, 2), vi: "Mẫu số là sai số chuẩn σ : √n, không phải σ." }] };
  } });
  T({ id: "sd-chi2", cap: "SD", mon: "bacsau", pm: "Phương pháp nghiên cứu", lk: "lieu", ten: "Kiểm định khi bình phương cho bảng 2 × 2", yc: "Tính thống kê khi bình phương về tính độc lập.", tao: function (r) {
    var t = r.pick([[30, 20, 20, 30], [40, 10, 25, 25], [18, 12, 10, 20], [45, 15, 30, 30], [24, 16, 12, 28]]), a = t[0], b = t[1], c = t[2], d = t[3], N = a + b + c + d, chi = tron(N * Math.pow(a * d - b * c, 2) / ((a + b) * (c + d) * (a + c) * (b + d)), 2);
    return { de: "Bảng 2 × 2 về hai biến định tính: hàng 1 gồm " + a + " và " + b + "; hàng 2 gồm " + c + " và " + d + ". Tính thống kê khi bình phương (không hiệu chỉnh liên tục), làm tròn đến hai chữ số thập phân.", kieu: "so", dap: chi, lt: 2, ts: { t: t }, hinh: { loai: "bang", m: [[a, b], [c, d]] },
      goi: ["Với bảng 2 × 2: χ² = N(ad - bc)² : [(a + b)(c + d)(a + c)(b + d)].", "N = " + N + "; ad - bc = " + (a * d - b * c) + ".", "Tổng hàng: " + (a + b) + ", " + (c + d) + "; tổng cột: " + (a + c) + ", " + (b + d) + "."],
      giai: ["N = " + N + "; (ad - bc)² = " + S(Math.pow(a * d - b * c, 2)) + ".", "χ² = " + N + " × " + S(Math.pow(a * d - b * c, 2)) + " : (" + (a + b) + " × " + (c + d) + " × " + (a + c) + " × " + (b + d) + ") ≈ " + S(chi, 2) + ".", "Bậc tự do 1, ngưỡng 3,84 ở mức ý nghĩa 5%: " + (chi > 3.84 ? "bác bỏ giả thuyết hai biến độc lập." : "chưa đủ căn cứ bác bỏ giả thuyết độc lập.")],
      sai: [{ v: tron(Math.pow(a * d - b * c, 2) / ((a + b) * (c + d) * (a + c) * (b + d)), 2), vi: "Em quên nhân với cỡ mẫu N ở tử số." }] };
  } });

  /* ---------- xuất ---------- */
  var THEO_ID = {}; DS.forEach(function (t) { THEO_ID[t.id] = t; });
  g.KKDE = { DS: DS, THEO_ID: THEO_ID, rng: rng, S: S, PS: PS, ps: ps, ucln: ucln, tron: tron,
    tao: function (id, seed) { var t = THEO_ID[id]; if (!t) return null; var it = t.tao(rng(seed)); it.cd = id; it.seed = seed; return it; } };
})(typeof window !== "undefined" ? window : globalThis);
