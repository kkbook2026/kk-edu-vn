/* KK-EDU GIA SƯ SỐ - bản 4.0 (18/12/2026) - PHÒNG LUYỆN GIA SƯ SỐ: giao diện, phiên luyện, trợ lý gia sư số.
   Trợ lý chạy ngay trên máy người học (không gọi dịch vụ AI bên ngoài, không gửi dữ liệu đi đâu). Tiến bộ lưu trong trình duyệt.
   © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền. */
(function (g) {
  "use strict";
  var K = g.KK5050, D = g.KKDE, HV = g.KKHINH, S = D.S, esc = K.esc, doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var KHO = "kkl_v1", QT = false, kho = {}, st = { cap: "", lop: 0, pm: "", mon: "" }, P = null;
  try { QT = localStorage.getItem("kk5050_qt") === "1"; } catch (e) {}
  try { kho = JSON.parse(localStorage.getItem(KHO) || "{}") || {}; } catch (e) { kho = {}; }
  kho.kn = kho.kn || {}; kho.ph = kho.ph || [];
  function luu() { try { localStorage.setItem(KHO, JSON.stringify(kho)); } catch (e) {} }
  var CAP = ["MN", "TH", "CS", "PT", "DH", "SD"], NHIP = ["Hiểu đề", "Lập kế hoạch", "Thực hiện"];
  /* Chủ đề vận dụng (soạn sẵn theo một lăng kính) -> chủ đề kĩ năng nền theo chương trình, dùng làm nửa Chương trình Việt Nam của buổi luyện. */
  var NEN_CD = { "th-gap-lan": ["th-bang-nhan"], "th-phan-con-lai": ["th-phan-so"], "th-mua-hang": ["th-cong-tru", "th-bang-nhan"], "th-bieu-do": ["th-trung-binh", "th-cong-tru"],
    "cs-luong-giac": ["cs-pythagore", "cs-ti-le-thuc"], "cs-thong-ke": ["cs-so-nguyen", "cs-ti-le-thuc"], "cs-giam-gia": ["cs-ti-le-thuc", "cs-pt-bac-nhat"],
    "dh-bayes": ["dh-ky-vong"], "dh-lai-kep": ["pt-cap-so"], "dh-npv": ["pt-cap-so"], "dh-nhi-phan": ["cs-luy-thua"], "dh-vong-lap": ["pt-cap-so"], "sd-hoi-quy": ["sd-cohen-d"], "sd-chi2": ["sd-z-test"] };
  function cdNen(id) { return (NEN_CD[id] || []).filter(function (x) { return D.THEO_ID[x]; }); }
  /* Xưng hô theo cấp: Mầm non gọi "con", phổ thông gọi "em", đại học và sau đại học gọi "bạn". Chỉ đổi chữ nằm ngoài thẻ HTML. */
  var XUNG = { MN: ["Con", "con"], DH: ["Bạn", "bạn"], SD: ["Bạn", "bạn"] }, RE_EM = /(^|[^A-Za-zÀ-ỹ0-9])([Ee])m(?![A-Za-zÀ-ỹ0-9])/g;
  function ngoi(s, x) { if (!x) return s; return String(s).replace(/(<[^>]+>)|([^<]+)/g, function (m, the, chu) { return the ? the : chu.replace(RE_EM, function (m2, a, c) { return a + (c === "E" ? x[0] : x[1]); }); }); }
  function xh(s) { return ngoi(s, P && P.xung); }

  /* ---------- chủ đề ---------- */
  function chuDe(cap, lop, pm, mon) { return D.DS.filter(function (t) { return t.cap === cap && (!lop || !t.lop || t.lop.indexOf(lop) >= 0) && (!pm || t.pm === pm) && (!mon || t.mon === mon); }); }
  function dsLop(cap) { var s = {}; D.DS.forEach(function (t) { if (t.cap === cap && t.lop) t.lop.forEach(function (l) { s[l] = 1; }); }); return Object.keys(s).map(Number).sort(function (a, b) { return a - b; }); }
  function dsPm(cap, lop, mon) { var r = []; chuDe(cap, lop, "", mon).forEach(function (t) { if (r.indexOf(t.pm) < 0) r.push(t.pm); }); return r; }
  function mucVung(id) { var k = kho.kn[id]; if (!k || !k.n) return { ma: 0, ten: "Chưa luyện" }; var tl = k.d / k.n; return k.n >= 10 && tl >= 0.8 ? { ma: 3, ten: "Vững" } : k.n >= 5 && tl >= 0.6 ? { ma: 2, ten: "Khá" } : { ma: 1, ten: "Đang luyện" }; }

  /* ---------- đọc số người học nhập ---------- */
  function docSo(s, mong) {
    s = String(s == null ? "" : s).replace(/[\u2212\u2013]/g, "-").replace(/[\s\u00a0%]/g, "").replace(/(đồng|cm|kg|km|m|g)$/i, "");
    if (!s) return null;
    var m = /^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/.exec(s);
    if (m) { var mau = parseFloat(m[2].replace(",", ".")); return mau ? parseFloat(m[1].replace(",", ".")) / mau : null; }
    if (!/^-?\d[\d.,]*$/.test(s) && !/^-?[.,]\d+$/.test(s)) return null;
    var ung = [];
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) ung.push(s.replace(/\./g, "").replace(",", "."));
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) { ung.push(s.replace(/\./g, "")); ung.push(s); }
    else ung.push(s.replace(",", "."));
    var v = ung.map(parseFloat).filter(function (x) { return isFinite(x); });
    if (!v.length) return null;
    if (mong != null) for (var i = 0; i < v.length; i++) if (ganBang(v[i], mong)) return v[i];
    return v[v.length - 1];
  }
  function ganBang(x, d, lt) { if (lt != null) return Math.abs(x - d) <= 0.5 * Math.pow(10, -lt) + 1e-9; return Math.abs(x - d) <= 1e-6 * Math.max(1, Math.abs(d)); }
  function docPS(s) {
    s = String(s || "").replace(/[\u2212\u2013]/g, "-").replace(/\s/g, "");
    var m = /^(-?\d+)\/(-?\d+)$/.exec(s); if (m && +m[2] !== 0) return { tu: +m[1] * (+m[2] < 0 ? -1 : 1), mau: Math.abs(+m[2]) };
    if (/^-?\d+$/.test(s)) return { tu: +s, mau: 1 };
    var x = docSo(s); if (x == null) return null;
    var mau2 = 1; while (Math.abs(x * mau2 - Math.round(x * mau2)) > 1e-9 && mau2 < 1e6) mau2 *= 10; return { tu: Math.round(x * mau2), mau: mau2 };
  }

  /* ---------- nửa "Phương pháp quốc tế": các cách bọc một bài gốc ---------- */
  function saiHopLe(it) { return (it.sai || []).filter(function (x) { return typeof x.v === "number" && isFinite(x.v) && !ganBang(x.v, it.dap, it.lt); }); }
  function bocUoc(it) {
    var a = it.dap, dv = it.dv ? " " + it.dv : "", c = [a * 0.4, a, a * 2.5].map(function (v) { return Number(v.toPrecision(1)); });
    if (c[0] === c[1] || c[1] === c[2]) return null;
    var thuTu = [0, 1, 2].sort(function (x, y) { return ((it.seed * (x + 3)) % 7) - ((it.seed * (y + 3)) % 7) || x - y; });
    return { de: it.de + '<p class="lt-phu">Chưa cần tính chính xác. Kết quả gần nhất với số nào?</p>', kieu: "chon", chon: thuTu.map(function (i) { return "Khoảng " + S(c[i]) + dv; }), dap: thuTu.indexOf(1), hinh: it.hinh, lk: "uoc",
      goi: ["Làm tròn các số trong đề cho dễ nhẩm.", "Nhẩm phép tính với các số đã làm tròn.", "So kết quả nhẩm với ba lựa chọn, chọn số gần nhất."],
      giai: ["Kết quả chính xác là " + S(a) + dv + ", gần nhất với lựa chọn \"Khoảng " + S(c[1]) + dv + "\"."].concat(it.giai), sai: [] };
  }
  function bocLoi(it, bac) {
    var ds = saiHopLe(it); if (!ds.length) return null;
    var sai = ds[it.seed % ds.length], ban = ["Minh", "Hà", "Khoa", "Vy"][it.seed % 4], saiThat = it.seed % 4 !== 0, hien = saiThat ? sai.v : it.dap, o = {}, kq = '<b>' + S(hien, it.lt) + (it.dv ? " " + esc(it.dv) : "") + '</b>';
    for (var k in it) o[k] = it[k];
    if (bac) { /* đại học, sau đại học: người cùng nhóm */
      o.de = it.de + '<p class="lt-phu">Một người cùng nhóm làm bài này và ra kết quả ' + kq + '. Hãy kiểm tra lại rồi nhập kết quả đúng. Nếu kết quả đó đã đúng thì nhập lại đúng số đó.</p>';
      o.goi = ["Tự giải lại bài, chưa nhìn kết quả của người cùng nhóm.", it.goi[1], "So kết quả vừa tính với kết quả của người cùng nhóm. Nếu khác nhau, thử tìm xem sai ở bước nào."];
      o.sauKhi = saiThat ? "Người cùng nhóm đã sai. " + ngoi(sai.vi, ["Người ấy", "người ấy"]) : "Người cùng nhóm đã làm đúng. Kiểm tra lại mà vẫn ra kết quả cũ là một cách khẳng định đáp án.";
    } else {
      o.de = it.de + '<p class="lt-phu">Bạn ' + ban + ' làm bài này và ra kết quả ' + kq + '. Em hãy kiểm tra giúp bạn rồi nhập kết quả đúng. Nếu bạn ấy đúng thì nhập lại đúng số đó.</p>';
      o.goi = ["Tự giải lại bài, chưa nhìn kết quả của bạn.", it.goi[1], "So kết quả của em với kết quả của bạn " + ban + ". Nếu khác nhau, thử tìm xem bạn sai ở bước nào."];
      o.sauKhi = saiThat ? "Bạn " + ban + " đã sai. " + ngoi(sai.vi, ["Bạn ấy", "bạn ấy"]) : "Bạn " + ban + " đã làm đúng. Kiểm tra lại mà vẫn ra kết quả cũ là một cách khẳng định đáp án.";
    }
    /* lỗi của người kia đã nêu trong đề: nếu người học nhập lại đúng số sai đó thì nói rõ, không chẩn đoán như lỗi của chính người học */
    o.sai = (it.sai || []).filter(function (x) { return x !== sai; });
    if (saiThat) o.sai.push({ v: sai.v, vi: "Đó chính là kết quả của " + (bac ? "người cùng nhóm" : "bạn " + ban) + ", và nó chưa đúng. Hãy tự giải lại từ đầu." });
    o.lk = "loi"; return o;
  }
  function bocMau(it, mau) {
    var o = {}; for (var k in it) o[k] = it[k];
    o.de = '<details class="lt-mau" open><summary>Bài mẫu đã giải</summary><div class="lt-mau-de">' + mau.de + '</div><ol>' + mau.giai.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ol></details><p class="lt-phu">Đến lượt em, bài cùng dạng:</p>' + it.de;
    o.lk = "mau"; return o;
  }
  function bocCam(it) {
    var o = {}; for (var k in it) o[k] = it[k];
    o.de = '<p class="lt-phu lt-ph">Người lớn: trước khi chạm màn hình, hãy bày đồ vật thật (hạt đậu, cúc áo, que tính) đúng như trong bài để con cầm và xếp. Sau đó con mới làm trên màn hình.</p>' + it.de;
    o.lk = "cam"; return o;
  }

  /* sinh một bài và kèm hình trực quan (hình của bộ sinh, nếu chưa có thì dựng từ tham số của bài) */
  function tao(id, s) { var it = D.tao(id, s); if (!it.hinh) { var h = HV.tuTs(id, it.ts); if (h) it.hinh = h; } return it; }
  /* ---------- dựng một phiên luyện: nửa Chương trình Việt Nam, nửa Phương pháp quốc tế ---------- */
  function taoPhien(ids, ten) {
    var t0 = D.THEO_ID[ids[0]], n = t0.cap === "MN" ? 6 : 10, seed = (Date.now() % 100000000) | 0, ds = [], bac = /^(DH|SD)$/.test(t0.cap),
      thuong = ids.filter(function (i) { return !D.THEO_ID[i].lk; }), rieng = ids.filter(function (i) { return D.THEO_ID[i].lk; }), nen = [];
    /* Chỉ chọn chủ đề vận dụng: nửa Chương trình Việt Nam là kĩ năng nền của chính chủ đề đó. */
    if (!thuong.length) rieng.forEach(function (i) { cdNen(i).forEach(function (x) { if (nen.indexOf(x) < 0) nen.push(x); }); });
    var gocTu = thuong.length ? thuong : nen.length ? nen : ids, coRieng = rieng.length && gocTu !== ids, vong = ["uoc", "loi", "mau", "loi", "mau"];
    for (var i = 0; i < n; i++) {
      var s = seed + i * 7919, k = Math.floor(i / 2), id, it, goc;
      if (i % 2 === 0) { id = gocTu[k % gocTu.length]; it = tao(id, s); it.nua = "goc"; it.laNen = !thuong.length && nen.length > 0; }
      else if (coRieng && (!thuong.length || k % 2 === 0)) { id = rieng[Math.floor(thuong.length ? k / 2 : k) % rieng.length]; it = tao(id, s); it.nua = "the"; it.lk = D.THEO_ID[id].lk; }
      else { id = gocTu[k % gocTu.length]; goc = tao(id, s); it = null;
        if (D.THEO_ID[id].cap === "MN") it = bocCam(goc);
        else { var c = vong[k % vong.length]; if (c === "uoc" && goc.kieu === "so" && Math.abs(goc.dap) >= 15) it = bocUoc(goc); if (!it && c !== "mau" && goc.kieu === "so") it = bocLoi(goc, bac); if (!it) it = bocMau(goc, tao(id, s + 1)); }
        it.nua = "the"; it.cd = id; it.seed = s; }
      it.cdTen = D.THEO_ID[it.cd].ten; ds.push(it);
    }
    return { ten: ten, ds: ds, i: 0, kq: [], ids: ids, loi: [], xung: XUNG[t0.cap] || null, coNen: !thuong.length && nen.length > 0 };
  }

  /* ---------- màn hình chọn chủ đề ---------- */
  function chip(ten, bat, dl) { return '<button type="button" class="chip' + (bat ? " on" : "") + '" aria-pressed="' + (bat ? "true" : "false") + '" ' + dl + '>' + esc(ten) + '</button>'; }
  function veChon() {
    P = null;
    var lops = st.cap ? dsLop(st.cap) : [], pms = st.cap ? dsPm(st.cap, st.lop, st.mon) : [], ds = st.cap ? chuDe(st.cap, st.lop, st.pm, st.mon) : [], tong = 0, daLuyen = 0;
    Object.keys(kho.kn).forEach(function (k) { tong += kho.kn[k].n || 0; daLuyen++; });
    var h = '<section class="lt-hero"><p class="lt-kicker">Phòng luyện GIA SƯ SỐ, bản ' + K.BAN + '</p><h1>Mỗi buổi luyện có hai nửa: <span>Chương trình Việt Nam</span> và <span>Phương pháp quốc tế</span></h1>' +
      '<p class="lt-mo">Nửa thứ nhất bám yêu cầu của chương trình Việt Nam. Nửa thứ hai luyện cùng kĩ năng đó theo những cách học tốt của 30 nền giáo dục: ước lượng trước, soi lỗi, xem mẫu rồi tự làm, vẽ thanh số, toán đời thật. Bài tập sinh mới mỗi lần, có hình trực quan và trợ lý gợi ý từng bước.</p></section>';
    h += '<section class="lt-khoi"><h2>Chọn cấp học</h2><div class="chips" role="group" aria-label="Cấp học">' + CAP.map(function (c) { return chip(K.TEN_CAP[c], st.cap === c, 'data-cap="' + c + '"'); }).join("") + '</div>';
    if (lops.length) h += '<h2>Chọn lớp</h2><div class="chips" role="group" aria-label="Lớp">' + chip("Tất cả", !st.lop, 'data-lop="0"') + lops.map(function (l) { return chip("Lớp " + l, st.lop === l, 'data-lop="' + l + '"'); }).join("") + '</div>';
    if (pms.length > 1) h += '<h2>Chọn môn</h2><div class="chips" role="group" aria-label="Môn">' + chip("Tất cả", !st.pm, 'data-pm=""') + pms.map(function (p) { return chip(p, st.pm === p, 'data-pm="' + esc(p) + '"'); }).join("") + '</div>';
    if (st.cap) {
      h += '<div class="lt-hang"><h2>Chủ đề (' + ds.length + ')</h2>' + (ds.length > 1 ? '<button type="button" class="nut chinh" id="btTron">Luyện trộn nhiều chủ đề</button>' : "") + '</div>';
      h += ds.length ? '<div class="lt-luoi">' + ds.map(function (t) { var m = mucVung(t.id), k = kho.kn[t.id];
        return '<button type="button" class="lt-the" data-cd="' + t.id + '"><span class="lt-the-pm">' + esc(t.pm) + (t.lop ? ", lớp " + t.lop.join(", ") : "") + '</span><b>' + esc(t.ten) + '</b><span class="lt-the-yc">' + esc(t.yc) + '</span>' +
          (t.lk ? '<span class="nhan the">' + esc(K.LK[t.lk].ten) + '</span>' + (cdNen(t.id).length ? '<span class="lt-the-nen">Câu nền: ' + esc(cdNen(t.id).map(function (x) { return D.THEO_ID[x].ten; }).join("; ")) + '</span>' : "") : "") + '<span class="lt-vung v' + m.ma + '">' + m.ten + (k && k.n ? ", " + k.n + " câu" : "") + '</span></button>'; }).join("") + '</div>'
        : '<p class="lt-trong">Chưa có chủ đề cho lựa chọn này. Hãy chọn "Tất cả" ở lớp hoặc môn.</p>';
    } else h += '<p class="lt-trong">Chọn một cấp học để xem các chủ đề luyện tập.</p>';
    h += '</section>';
    h += '<section class="lt-khoi lt-ba"><div><h3>Hai nửa trong một buổi</h3><p>Mỗi buổi 10 câu: 5 câu Chương trình Việt Nam và 5 câu Phương pháp quốc tế xen kẽ nhau. Chủ đề vận dụng thì câu Chương trình Việt Nam là kĩ năng nền của nó. Với Mầm non là 6 câu, luôn làm cùng người lớn.</p></div>' +
      '<div><h3>Trợ lý gợi ý theo bốn nhịp</h3><p>Hiểu đề, lập kế hoạch, thực hiện, nhìn lại. Trợ lý nhận ra các lỗi sai thường gặp và nói rõ sai ở đâu, không đưa ngay đáp án. Hình minh họa hiện sẵn khi chủ đề còn mới, lùi dần khi đã vững.</p></div>' +
      '<div><h3>Tiến bộ lưu ngay trên máy này</h3><p>' + (tong ? "Đã làm " + tong + " câu ở " + daLuyen + " chủ đề. " : "") + 'Kết quả chỉ lưu trong trình duyệt này, không gửi đi đâu.' + (tong ? ' <button type="button" class="lk" id="btXoa">Xóa tiến bộ trên máy này</button>' : "") + '</p></div></section>';
    if (kho.ph.length) h += '<section class="lt-khoi"><h2>Buổi luyện gần đây</h2><ul class="lt-ls">' + kho.ph.slice(0, 5).map(function (p) { var d = new Date(p.t);
      return '<li><span>' + ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + '</span><b>' + esc(p.ten) + '</b><span>' + p.dung + '/' + p.n + ' câu đúng ngay' + (p.giup ? ', ' + p.giup + ' câu cần gợi ý' : '') + '</span></li>'; }).join("") + '</ul></section>';
    if (QT) h += '<section class="lt-khoi" id="dan-chung"><h2>Dẫn chứng của mô hình học liệu GIA SƯ SỐ (chỉ Quản trị thấy)</h2>' + K.htmlDanChung() + '</section>';
    $("#lt").innerHTML = h;
    if (QT && location.hash === "#dan-chung") { var e = $("#dan-chung"); if (e) e.scrollIntoView(); }
  }

  /* ---------- trợ lý ---------- */
  function noi(html, loai, chiNhatKy) {
    var log = $("#ltLog"); if (!log) return; var d = doc.createElement("div"); d.className = "bong " + (loai || ""); d.innerHTML = xh(html); log.appendChild(d); log.scrollTop = log.scrollHeight;
    var m = $("#ltMoi"); if (m && !chiNhatKy) m.appendChild(d.cloneNode(true)); /* bản chiếu: không đọc lại cho trình đọc màn hình */
  }
  function luotMoi() { var m = $("#ltMoi"); if (m) m.innerHTML = ""; }
  function chanDoan(it, tl) {
    /* trả về lời nhận xét cho một câu trả lời sai */
    var i, ds = it.sai || [];
    if (it.kieu === "so") {
      for (i = 0; i < ds.length; i++) if (typeof ds[i].v === "number" && ganBang(tl, ds[i].v, it.lt)) return ds[i].vi;
      var d = it.dap;
      if (d !== 0 && ganBang(tl, -d, it.lt)) return "Em sai dấu. Xem lại dấu của kết quả.";
      if (it.lt != null && Math.abs(tl - d) <= 1.2 * Math.pow(10, -it.lt)) return "Gần đúng rồi. Đề yêu cầu làm tròn đến " + it.lt + " chữ số thập phân, em kiểm tra lại bước làm tròn.";
      if (d !== 0 && tl !== 0) { var tiso = tl / d, k = [10, 100, 1000]; for (i = 0; i < 3; i++) if (ganBang(tiso, k[i]) || ganBang(tiso, 1 / k[i])) return "Kết quả của em lệch đúng " + S(k[i]) + " lần. Kiểm tra lại dấu phẩy hoặc bước đổi đơn vị."; }
      return "";
    }
    if (it.kieu === "phanso") { for (i = 0; i < ds.length; i++) if (ds[i].v && tl.tu * ds[i].v.mau === ds[i].v.tu * tl.mau) return ds[i].vi; if (tl.tu * it.dap.tu === tl.mau * it.dap.mau && tl.tu !== tl.mau) return "Em viết ngược tử số và mẫu số."; if (tl.tu * it.dap.mau === -it.dap.tu * tl.mau) return "Em sai dấu của phân số."; return ""; }
    if (it.kieu === "cap") { for (i = 0; i < ds.length; i++) if (ds[i].v && ganBang(tl[0], ds[i].v[0]) && ganBang(tl[1], ds[i].v[1])) return ds[i].vi; var a = ganBang(tl[0], it.dap[0]), b = ganBang(tl[1], it.dap[1]); if (a !== b) return "Ô \"" + it.nhan[a ? 0 : 1] + "\" đã đúng. Em xem lại ô \"" + it.nhan[a ? 1 : 0] + "\"."; return ""; }
    if (it.kieu === "chu") { for (i = 0; i < ds.length; i++) if (ds[i].v === tl) return ds[i].vi; return ""; }
    return "";
  }
  function nhinLai(it) {
    return it.kieu === "so" || it.kieu === "cap" ? "Nhìn lại: kết quả này có hợp lý với đề bài không? Em thử nói lại cách làm bằng một câu." : it.kieu === "phanso" ? "Nhìn lại: phân số đã tối giản chưa, và nó lớn hơn hay nhỏ hơn 1?" : "Nhìn lại: vì sao các lựa chọn còn lại không đúng?";
  }

  /* ---------- màn hình làm bài ---------- */
  function oNhap(it) {
    var dv = it.dv ? '<span class="lt-dv">' + esc(it.dv) + '</span>' : "", o = "", am = /^(CS|PT|DH|SD)$/.test(D.THEO_ID[it.cd].cap),
      doi = function (i) { return am ? '<button type="button" class="lt-doi" data-doi="tl' + i + '" aria-label="Đổi dấu âm, dương cho ô này" title="Đổi dấu âm, dương">±</button>' : ""; };
    if (it.kieu === "so" || it.kieu === "chu") o = '<label class="lt-o"><span>' + esc(it.nhanDon || "Kết quả") + '</span><span class="lt-oh"><input id="tl0" ' + (it.kieu === "so" ? 'inputmode="decimal"' : 'inputmode="numeric"') + ' autocomplete="off" autocapitalize="off" spellcheck="false">' + (it.kieu === "so" ? doi(0) : "") + dv + '</span></label>';
    else if (it.kieu === "phanso") o = '<label class="lt-o"><span>Kết quả (viết dạng a/b)</span><input id="tl0" inputmode="text" autocomplete="off" placeholder="ví dụ 3/4" spellcheck="false"></label>';
    else if (it.kieu === "cap") o = it.nhan.map(function (n, i) { return '<label class="lt-o"><span>' + esc(n) + '</span><span class="lt-oh"><input id="tl' + i + '" inputmode="decimal" autocomplete="off" spellcheck="false">' + doi(i) + (i === it.nhan.length - 1 ? dv : "") + '</span></label>'; }).join("");
    else if (it.kieu === "heso") { var nv = it.hinh.ve.length; o = '<div class="lt-pthh">' + it.nhan.map(function (n, i) { return (i === nv ? '<span class="mt">→</span>' : i ? '<span class="mt">+</span>' : "") + '<label class="lt-hs"><input id="tl' + i + '" type="number" min="1" max="12" value="1" inputmode="numeric" aria-label="Hệ số của ' + esc(n) + '"><span>' + esc(n) + '</span></label>'; }).join("") + '</div>'; }
    else if (it.kieu === "chon") o = '<div class="lt-chon" role="group" aria-label="Các lựa chọn">' + it.chon.map(function (c, i) { return '<button type="button" class="lt-lc" aria-pressed="false" data-lc="' + i + '">' + esc(c) + '</button>'; }).join("") + '</div>';
    return o;
  }
  function veHinh(it, mo) {
    var h = it.hinh, box = $("#ltHinh"); if (!box) return;
    if (!h) { box.innerHTML = ""; return; }
    /* hình chứa lời giải luôn nằm sau nút bấm; hình đỡ thì hiện sẵn khi chủ đề còn mới và lùi về sau nút khi người học đã khá */
    var an = HV.AN[h.loai] || (HV.MO[h.loai] && mucVung(it.cd).ma >= 2 ? "Xem hình minh họa" : "");
    if (an && !mo) { box.innerHTML = '<button type="button" class="nut nho" id="btHinh">' + an + ' (tính là một gợi ý)</button>'; return; }
    box.innerHTML = HV.ve(h); HV.gan(box, function () { P.cau.giup = true; });
  }
  function veCau() {
    var it = P.ds[P.i], n = P.ds.length, lk = it.lk ? K.LK[it.lk] : null;
    P.cau = { lan: 0, goi: 0, giai: 0, giup: false, xong: false, chon: -1 };
    var cham = P.ds.map(function (x, i) { var r = P.kq[i]; return '<i class="' + (i === P.i ? "dang" : r ? r : "") + '"></i>'; }).join("");
    var nguon = QT && lk ? '<span class="lt-nguon">Ý tưởng tham khảo: ' + lk.goc.map(function (m) { var e = K.NEN.filter(function (x) { return x.ma === m; })[0]; return esc(e ? e.ten : m); }).join(", ") + '</span>' : "";
    $("#lt").innerHTML = '<h1 class="lt-ten">Phòng luyện GIA SƯ SỐ: ' + esc(P.ten) + '</h1><div class="lt-dau"><button type="button" class="nut nho" id="btThoat">Chọn chủ đề khác</button><div class="lt-tien" role="img" aria-label="Câu ' + (P.i + 1) + ' trên ' + n + '">' + cham + '</div><span class="lt-stt">Câu ' + (P.i + 1) + '/' + n + '</span></div>' +
      '<div class="lt-san"><article class="lt-cau"><div class="lt-nhan"><span class="nhan ' + (it.nua === "goc" ? "goc" : "the") + '">' + (it.nua === "goc" ? "Chương trình Việt Nam" : "Phương pháp quốc tế: " + esc(lk ? lk.ten : "")) + '</span><span class="lt-cd">' + (it.laNen ? "Kĩ năng nền: " : "") + esc(it.cdTen) + '</span>' + nguon + '</div>' +
      (lk && it.nua !== "goc" ? '<p class="lt-lky">' + esc(lk.y) + '</p>' : "") +
      '<div class="lt-de" id="ltDe">' + xh(it.de) + '</div><div class="lt-hinh" id="ltHinh"></div>' +
      '<form class="lt-tl" id="ltForm" novalidate>' + oNhap(it) + '<button type="submit" class="nut chinh" id="btKiem">Kiểm tra</button></form>' +
      '<div class="lt-moi" id="ltMoi" aria-hidden="true"></div>' +
      '<div class="lt-sau" id="ltSau" hidden><button type="button" class="nut chinh" id="btTiep">' + (P.i + 1 < n ? "Câu tiếp theo" : "Xem kết quả buổi luyện") + '</button></div>' +
      '<div class="lt-nut"><button type="button" class="nut nho" id="btGoi">Gợi ý (0/3)</button><button type="button" class="nut nho" id="btGiai">Giải từng bước</button>' + (g.speechSynthesis ? '<button type="button" class="nut nho" id="btNghe">Nghe đề</button>' : "") + '</div>' +
      (it.ph ? '<p class="lt-phu lt-ph">' + esc(it.ph) + '</p>' : "") + '</article>' +
      '<aside class="lt-tro" aria-label="Trợ lý gia sư số"><h2>Trợ lý gia sư số</h2><div class="lt-log" id="ltLog" aria-live="polite"></div></aside></div>';
    veHinh(it, false);
    if (it.kieu === "heso") capNhatPTHH();
    noi(P.i === 0 ? (P.coNen ? "Chào em. Chủ đề em chọn là bài vận dụng, nên trước mỗi câu vận dụng có một câu kĩ năng nền theo chương trình. " : "Chào em. ") + "Cứ làm theo cách của em trước. Khi cần, bấm <b>Gợi ý</b>: tôi gợi ý từng nhịp, không nói ngay đáp án." : "Câu " + (P.i + 1) + ". Đọc kĩ đề rồi thử trước nhé.", "tl", true);
    var o = $("#tl0"); if (o && g.matchMedia && g.matchMedia("(min-width:900px)").matches) { try { o.focus({ preventScroll: true }); } catch (e) {} }
    g.scrollTo(0, 0);
  }
  function capNhatPTHH() { var it = P.ds[P.i], hs = it.nhan.map(function (_, i) { var v = parseInt(($("#tl" + i) || {}).value, 10); return v > 0 ? v : 1; }); $("#ltHinh").innerHTML = HV.ve(it.hinh, hs); return hs; }
  function ketThucCau(kq) {
    var it = P.ds[P.i]; P.cau.xong = true; P.kq[P.i] = kq;
    var k = kho.kn[it.cd] = kho.kn[it.cd] || { n: 0, d: 0 }; k.n++; k.d += kq === "dung" ? 1 : kq === "giup" ? 0.5 : 0; k.t = Date.now(); luu();
    doc.querySelectorAll("#ltForm input, #ltForm button, .lt-lc, #btGoi, #btGiai").forEach(function (e) { e.disabled = true; });
    var s = $("#ltSau"); s.hidden = false; var b = $("#btTiep"); try { b.focus({ preventScroll: true }); } catch (e) {} s.scrollIntoView({ block: "nearest" });
  }
  function loiGiai(it) { return '<ol class="lt-giai">' + it.giai.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ol>'; }
  function dapAnChu(it) {
    return it.kieu === "so" ? S(it.dap, it.lt) + (it.dv ? " " + esc(it.dv) : "") : it.kieu === "phanso" ? D.PS(it.dap.tu, it.dap.mau) : it.kieu === "cap" ? it.nhan.map(function (n, i) { return esc(n) + ": " + S(it.dap[i]); }).join("; ") : it.kieu === "heso" ? it.dap.join(", ") : it.kieu === "chon" ? esc(it.chon[it.dap]) : esc(it.dap);
  }
  function kiem() {
    var it = P.ds[P.i], c = P.cau, tl, dung = false, ghiChu = "", cd = "", i;
    if (c.xong) return;
    if (it.kieu === "so") { tl = docSo($("#tl0").value, it.dap); if (tl == null) return noi($("#tl0").value.trim() ? "Tôi chưa đọc được số này. Em nhập số, ví dụ 12,5 hoặc -3." : "Em chưa nhập kết quả.", "tl nhac"); dung = ganBang(tl, it.dap, it.lt); }
    else if (it.kieu === "phanso") { tl = docPS($("#tl0").value); if (!tl) return noi("Em viết phân số theo dạng tử/mẫu, ví dụ 3/4.", "tl nhac"); dung = tl.tu * it.dap.mau === it.dap.tu * tl.mau; if (dung && D.ucln(tl.tu, tl.mau) !== 1 && tl.mau !== 1) ghiChu = "Em có thể rút gọn thành " + D.PS(it.dap.tu, it.dap.mau) + "."; }
    else if (it.kieu === "cap") { tl = it.nhan.map(function (_, j) { return docSo($("#tl" + j).value, it.dap[j]); }); if (tl.some(function (x) { return x == null; })) return noi("Em nhập đủ cả " + it.nhan.length + " ô nhé.", "tl nhac"); dung = tl.every(function (x, j) { return ganBang(x, it.dap[j]); }); }
    else if (it.kieu === "heso") { tl = capNhatPTHH(); var lech = demPTHH(it, tl); dung = !lech && tl.every(function (x, j) { return x === it.dap[j]; });
      if (!dung) cd = lech ? "Nguyên tố " + lech.nt + ": vế trái có " + lech.trai + " nguyên tử, vế phải có " + lech.phai + ". Chỉnh hệ số để hai bên bằng nhau." : "Phương trình đã cân bằng nhưng hệ số chưa tối giản. Chia tất cả hệ số cho ước chung lớn nhất của chúng."; }
    else if (it.kieu === "chon") { if (c.chon < 0) return noi("Em chọn một đáp án rồi bấm Kiểm tra.", "tl nhac"); tl = c.chon; dung = tl === it.dap; }
    else { tl = String($("#tl0").value || "").replace(/\s/g, ""); if (!tl) return noi("Em chưa nhập kết quả.", "tl nhac"); dung = tl === it.dap; }
    c.lan++;
    if (dung) {
      var kq = c.lan === 1 && !c.goi && !c.giai && !c.giup ? "dung" : "giup";
      noi("<b>" + (kq === "dung" ? "Chính xác ngay lần đầu." : "Đúng rồi.") + "</b> " + ghiChu + (it.sauKhi ? " " + it.sauKhi : ""), "tl tot");
      noi(nhinLai(it), "tl");
      if (kq === "giup" || it.lk === "uoc") noi("Lời giải đầy đủ để em so lại:" + loiGiai(it), "tl");
      return ketThucCau(kq);
    }
    if (!cd) cd = chanDoan(it, tl);
    if (cd) { noi("<b>Chưa đúng.</b> " + cd, "tl sai"); if (P.loi.indexOf(cd) < 0) P.loi.push(cd); }
    else noi("<b>Chưa đúng.</b> " + (c.lan === 1 ? "Em kiểm tra lại từng bước, hoặc bấm Gợi ý." : "Mình cùng xem gợi ý nhé."), "tl sai");
    if (it.kieu === "chon") { var b = doc.querySelector('.lt-lc[data-lc="' + tl + '"]'); if (b) { b.classList.add("sai"); b.classList.remove("on"); b.disabled = true; b.setAttribute("aria-pressed", "false"); } c.chon = -1;
      if (doc.querySelectorAll(".lt-lc:not(:disabled)").length <= 1) { noi("Đáp án đúng: <b>" + dapAnChu(it) + "</b>." + loiGiai(it), "tl"); return ketThucCau("sai"); } }
    if (c.lan >= 3) { noi("Ta đã thử ba lần. Đáp án đúng: <b>" + dapAnChu(it) + "</b>. Cùng đọc lời giải:" + loiGiai(it) + (it.sauKhi ? "<p>" + it.sauKhi + "</p>" : ""), "tl"); return ketThucCau("sai"); }
    if (c.lan === 2 && c.goi < 3) goiY();
  }
  function demPTHH(it, hs) { var s = it.hinh, nv = s.ve.length, tv = {}, tp = {}, lech = null; s.ve.forEach(function (x, i) { for (var k in x[1]) tv[k] = (tv[k] || 0) + hs[i] * x[1][k]; }); s.ph.forEach(function (x, i) { for (var k in x[1]) tp[k] = (tp[k] || 0) + hs[nv + i] * x[1][k]; }); Object.keys(tv).forEach(function (k) { if (!lech && tv[k] !== (tp[k] || 0)) lech = { nt: k, trai: tv[k], phai: tp[k] || 0 }; }); return lech; }
  function goiY() {
    var it = P.ds[P.i], c = P.cau; if (c.xong || c.goi >= 3) return;
    noi('<span class="nhip">Nhịp ' + (c.goi + 1) + ": " + NHIP[c.goi] + "</span>" + it.goi[c.goi], "tl goi"); c.goi++;
    var b = $("#btGoi"); b.textContent = "Gợi ý (" + c.goi + "/3)"; if (c.goi >= 3) b.disabled = true;
    if (c.goi >= 2 && it.hinh && $("#btHinh")) veHinh(it, true);
  }
  function giaiTungBuoc() {
    var it = P.ds[P.i], c = P.cau; if (c.xong) return;
    if (c.giai < it.giai.length) { noi('<span class="nhip">Bước ' + (c.giai + 1) + "/" + it.giai.length + "</span>" + it.giai[c.giai], "tl goi"); c.giai++; }
    if (c.giai >= it.giai.length) { noi("Đáp án: <b>" + dapAnChu(it) + "</b>. Câu này tính là chưa tự làm được; em sẽ gặp lại dạng này ở buổi sau." + (it.sauKhi ? " " + it.sauKhi : ""), "tl"); ketThucCau("sai"); }
    else $("#btGiai").textContent = "Bước tiếp (" + c.giai + "/" + it.giai.length + ")";
  }
  function nghe() {
    try { var t = ($("#ltDe").textContent || "").replace(/×/g, " nhân ").replace(/ : /g, " chia ").replace(/=/g, " bằng ").replace(/\?/g, " mấy "); g.speechSynthesis.cancel(); var u = new g.SpeechSynthesisUtterance(t); u.lang = "vi-VN"; u.rate = 0.9; g.speechSynthesis.speak(u); } catch (e) {}
  }

  /* ---------- tổng kết ---------- */
  function veTongKet() {
    var n = P.ds.length, dung = 0, giup = 0, sai = 0, goc = [0, 0], the = [0, 0];
    P.kq.forEach(function (r, i) { if (r === "dung") dung++; else if (r === "giup") giup++; else sai++; var nh = P.ds[i].nua === "goc" ? goc : the; nh[1]++; if (r !== "sai") nh[0]++; });
    kho.ph.unshift({ t: Date.now(), ten: P.ten, dung: dung, giup: giup, n: n }); kho.ph = kho.ph.slice(0, 30); luu();
    var loi = P.loi.length ? '<h3>Lỗ hổng cần vá</h3><ul class="lt-loi">' + P.loi.map(function (x) { return "<li>" + xh(x) + "</li>"; }).join("") + '</ul>' : '<p>' + xh("Buổi này em không mắc lỗi sai thường gặp nào.") + '</p>';
    var loiKhuyen = sai >= n / 2 ? "Chủ đề này còn mới với em. Buổi sau nên dùng Gợi ý sớm hơn và đọc kĩ lời giải từng bước." : dung >= n * 0.8 ? "Em làm chắc tay. Có thể chuyển sang chủ đề kế tiếp hoặc luyện trộn nhiều chủ đề." : "Em đang tiến bộ. Luyện lại chủ đề này một buổi nữa sau một hai ngày để nhớ lâu hơn.";
    $("#lt").innerHTML = '<section class="lt-khoi lt-kq"><p class="lt-kicker">Kết quả buổi luyện</p><h1>' + esc(P.ten) + '</h1>' +
      '<div class="lt-so"><div><b>' + dung + '</b><span>đúng ngay lần đầu</span></div><div><b>' + giup + '</b><span>đúng sau khi được gợi ý</span></div><div><b>' + sai + '</b><span>chưa tự làm được</span></div></div>' +
      '<div class="lt-nua"><div><span class="nhan goc">Chương trình Việt Nam</span> làm được ' + goc[0] + '/' + goc[1] + ' câu</div><div><span class="nhan the">Phương pháp quốc tế</span> làm được ' + the[0] + '/' + the[1] + ' câu</div></div>' +
      '<p class="lt-mo">' + xh(loiKhuyen) + '</p>' + loi +
      '<div class="lt-nut"><button type="button" class="nut chinh" id="btLai">Luyện lại chủ đề này</button><button type="button" class="nut nho" id="btVe">Chọn chủ đề khác</button></div></section>';
    g.scrollTo(0, 0);
  }

  /* ---------- sự kiện ---------- */
  function batDau(ids, ten) { P = taoPhien(ids, ten); veCau(); }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("button, [data-cd]") : null; if (!t) return;
    if (t.dataset.cap) { st.cap = t.dataset.cap; st.lop = 0; st.pm = ""; st.mon = ""; return veChon(); }
    if (t.dataset.lop != null && t.classList.contains("chip")) { st.lop = +t.dataset.lop; st.pm = ""; return veChon(); }
    if (t.dataset.pm != null && t.classList.contains("chip")) { st.pm = t.dataset.pm; return veChon(); }
    if (t.dataset.cd) return batDau([t.dataset.cd], D.THEO_ID[t.dataset.cd].ten);
    if (t.dataset.doi && P && !P.cau.xong) { var o = $("#" + t.dataset.doi); if (o) { var v = o.value.trim(); o.value = /^[-\u2212]/.test(v) ? v.slice(1) : "-" + v; try { o.focus({ preventScroll: true }); } catch (e2) {} } return; }
    if (/^bt(Goi|Giai|Hinh)$/.test(t.id)) luotMoi();
    if (t.dataset.lc != null && P && !P.cau.xong && !t.disabled) { P.cau.chon = +t.dataset.lc; doc.querySelectorAll(".lt-lc").forEach(function (b) { var on = b === t; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); return; }
    switch (t.id) {
      case "btTron": var ds = chuDe(st.cap, st.lop, st.pm, st.mon).map(function (x) { return x.id; }); ds = D.rng(Date.now() % 1e9).xao(ds); return batDau(ds, "Luyện trộn: " + K.TEN_CAP[st.cap] + (st.lop ? ", lớp " + st.lop : "") + (st.pm ? ", " + st.pm : ""));
      case "btXoa": if (g.confirm("Xóa toàn bộ tiến bộ luyện tập lưu trên máy này?")) { kho = { kn: {}, ph: [] }; luu(); veChon(); } return;
      case "btThoat": case "btVe": return veChon();
      case "btLai": return batDau(P.ids, P.ten);
      case "btGoi": return goiY();
      case "btGiai": return giaiTungBuoc();
      case "btNghe": return nghe();
      case "btHinh": P.cau.giup = true; return veHinh(P.ds[P.i], true);
      case "btTiep": P.i++; return P.i < P.ds.length ? veCau() : veTongKet();
    }
  });
  doc.addEventListener("submit", function (e) { if (e.target && e.target.id === "ltForm") { e.preventDefault(); luotMoi(); kiem(); } });
  doc.addEventListener("input", function (e) { if (P && e.target && /^tl\d+$/.test(e.target.id) && P.ds[P.i].kieu === "heso") capNhatPTHH(); });

  /* ---------- khởi động: đọc lựa chọn từ địa chỉ trang (liên kết từ trang sách) ---------- */
  (function () {
    var q = {}; (location.search || "").replace(/^\?/, "").split("&").forEach(function (p) { var kv = p.split("="); if (kv[0]) q[kv[0]] = decodeURIComponent(kv[1] || ""); });
    if (CAP.indexOf(q.cap) >= 0) { st.cap = q.cap; var l = parseInt(q.lop, 10); if (l && dsLop(st.cap).indexOf(l) >= 0) st.lop = l; if (q.mon && chuDe(st.cap, st.lop, "", q.mon).length) st.mon = q.mon; if (q.pm && chuDe(st.cap, st.lop, q.pm, st.mon).length) st.pm = q.pm;
      /* nhóm môn chỉ có một phân môn (ví dụ Toán phổ thông): chuyển thành lựa chọn trên hàng "Chọn môn" để người học đổi môn được */
      if (st.mon && !st.pm) { var ps = dsPm(st.cap, st.lop, st.mon); if (ps.length === 1) { st.pm = ps[0]; st.mon = ""; } } }
    veChon();
  })();
  g.KKLUYEN = { docSo: docSo, docPS: docPS, ganBang: ganBang, taoPhien: taoPhien, chanDoan: chanDoan, tao: tao, cdNen: cdNen, phien: function () { return P; } };
})(window);
