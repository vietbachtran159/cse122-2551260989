(function () {
  "use strict";

  var oPhepTinh = document.getElementById("phep-tinh");
  var oKetQua = document.getElementById("ket-qua");
  var oBanPhim = document.getElementById("ban-phim");

  var CAC_PHEP = "+−×÷%";

  var bieuThuc = "";
  var ketQua = "0";
  var daTinh = false;

  /* ---------- Bộ phân tích biểu thức an toàn (không dùng eval) ---------- */

  function tachToken(chuoi) {
    var tokens = [];
    var i = 0;
    while (i < chuoi.length) {
      var c = chuoi.charAt(i);
      if (c === " ") { i++; continue; }
      if ((c >= "0" && c <= "9") || c === ".") {
        var so = "";
        while (i < chuoi.length) {
          var k = chuoi.charAt(i);
          if ((k >= "0" && k <= "9") || k === ".") { so += k; i++; } else break;
        }
        if ((so.match(/\./g) || []).length > 1 || so === ".") throw new Error("Số không hợp lệ");
        tokens.push({ loai: "so", giaTri: parseFloat(so) });
        continue;
      }
      if ("+−-×*÷/%()".indexOf(c) >= 0) {
        var chuan = c;
        if (c === "-") chuan = "−";
        if (c === "*") chuan = "×";
        if (c === "/") chuan = "÷";
        tokens.push({ loai: chuan });
        i++;
        continue;
      }
      throw new Error("Ký tự không hợp lệ");
    }
    return tokens;
  }

  function tinhGiaTri(tokens) {
    var vt = 0;

    function xem() { return tokens[vt]; }
    function an() { return tokens[vt++]; }

    function bieuThucCon() {
      var gt = soHang();
      while (xem() && (xem().loai === "+" || xem().loai === "−")) {
        var op = an().loai;
        var phai = soHang();
        gt = op === "+" ? gt + phai : gt - phai;
      }
      return gt;
    }

    function soHang() {
      var gt = nhanChia();
      while (xem() && (xem().loai === "×" || xem().loai === "÷" || xem().loai === "%")) {
        var op = an().loai;
        var phai = nhanChia();
        if (op === "×") gt = gt * phai;
        else if (op === "÷") {
          if (phai === 0) throw new Error("Không thể chia cho 0");
          gt = gt / phai;
        } else {
          if (phai === 0) throw new Error("Không thể chia cho 0");
          gt = gt % phai;
        }
      }
      return gt;
    }

    function nhanChia() {
      var t = xem();
      if (!t) throw new Error("Thiếu số");
      if (t.loai === "so") { an(); return t.giaTri; }
      if (t.loai === "−") { an(); return -nhanChia(); }
      if (t.loai === "+") { an(); return nhanChia(); }
      if (t.loai === "(") {
        an();
        var gt = bieuThucCon();
        if (!xem() || xem().loai !== ")") throw new Error("Thiếu dấu ngoặc");
        an();
        return gt;
      }
      throw new Error("Biểu thức không hợp lệ");
    }

    var kq = bieuThucCon();
    if (vt < tokens.length) throw new Error("Biểu thức không hợp lệ");
    if (!isFinite(kq)) throw new Error("Không tính được");
    return kq;
  }

  function canBangNgoac(s) {
    var mo = 0;
    for (var i = 0; i < s.length; i++) {
      if (s.charAt(i) === "(") mo++;
      else if (s.charAt(i) === ")") mo--;
    }
    while (mo > 0) { s += ")"; mo--; }
    return s;
  }

  function tinhBieuThuc(chuoi) {
    var s = chuoi.trim();
    if (s === "") return null;
    return parseFloat(tinhGiaTri(tachToken(canBangNgoac(s))).toPrecision(12));
  }

  /* ---------- Trạng thái & hiển thị ---------- */

  function datLai() {
    bieuThuc = "";
    ketQua = "0";
    daTinh = false;
  }

  function capNhatKetQua() {
    if (bieuThuc === "") { ketQua = "0"; return; }
    try {
      var kq = tinhBieuThuc(bieuThuc);
      if (kq !== null) ketQua = String(kq);
    } catch (e) {
      // Biểu thức đang nhập dở: giữ nguyên kết quả trước đó
    }
  }

  function hienThiBieuThuc(chuoi) {
    return chuoi
      .replace(/([+−×÷%])/g, " $1 ")
      .replace(/\(\s+/g, "(")
      .replace(/\s+\)/g, ")")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^−\s+/, "−")
      .replace(/\(−\s+/g, "(−");
  }

  function veManHinh() {
    oPhepTinh.textContent = hienThiBieuThuc(bieuThuc);
    oKetQua.textContent = ketQua;
  }

  /* ---------- Xử lý từng loại phím ---------- */

  function luuChuSo(c) {
    if (daTinh || ketQua === "Lỗi") datLai();
    bieuThuc += c;
    capNhatKetQua();
    veManHinh();
  }

  function luuDauCham() {
    if (daTinh || ketQua === "Lỗi") datLai();
    var manhSo = bieuThuc.match(/[0-9.]*$/)[0];
    if (manhSo.indexOf(".") >= 0) return;
    var cuoi = bieuThuc.slice(-1);
    if (bieuThuc === "" || CAC_PHEP.indexOf(cuoi) >= 0 || cuoi === "(") {
      bieuThuc += "0.";
    } else {
      bieuThuc += ".";
    }
    capNhatKetQua();
    veManHinh();
  }

  function luuPhepToan(op) {
    if (bieuThuc === "" || ketQua === "Lỗi") {
      if (op === "−") { datLai(); bieuThuc = "−"; veManHinh(); }
      return;
    }
    if (daTinh) {
      daTinh = false;
      bieuThuc = ketQua + op;
      capNhatKetQua();
      veManHinh();
      return;
    }
    var cuoi = bieuThuc.slice(-1);
    if (CAC_PHEP.indexOf(cuoi) >= 0) {
      if (bieuThuc.length === 1) bieuThuc = op === "−" ? "−" : "";
      else bieuThuc = bieuThuc.slice(0, -1) + op;
    } else if (cuoi === "(") {
      if (op === "−") bieuThuc += op;
    } else {
      bieuThuc += op;
    }
    capNhatKetQua();
    veManHinh();
  }

  function bamNgoac() {
    if (daTinh || ketQua === "Lỗi") datLai();
    var cuoi = bieuThuc.slice(-1);
    var soMo = 0;
    var soDong = 0;
    for (var i = 0; i < bieuThuc.length; i++) {
      if (bieuThuc.charAt(i) === "(") soMo++;
      else if (bieuThuc.charAt(i) === ")") soDong++;
    }
    if (bieuThuc === "" || CAC_PHEP.indexOf(cuoi) >= 0 || cuoi === "(") {
      bieuThuc += "(";
    } else if (soMo > soDong) {
      bieuThuc += ")";
    } else {
      bieuThuc += "×(";
    }
    capNhatKetQua();
    veManHinh();
  }

  function tinhKetQua() {
    if (bieuThuc === "") return;
    try {
      var kq = tinhBieuThuc(bieuThuc);
      if (kq === null) return;
      bieuThuc = canBangNgoac(bieuThuc);
      ketQua = String(kq);
      daTinh = true;
    } catch (e) {
      ketQua = "Lỗi";
      daTinh = false;
    }
    veManHinh();
  }

  function xoaHet() {
    datLai();
    veManHinh();
  }

  function xoaMotKyTu() {
    if (daTinh) { datLai(); veManHinh(); return; }
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatKetQua();
    veManHinh();
  }

  function xuLyBam(bam) {
    if (bam === "C") { xoaHet(); return; }
    if (bam === "=") { tinhKetQua(); return; }
    if (bam === ".") { luuDauCham(); return; }
    if (bam === "()") { bamNgoac(); return; }
    if (CAC_PHEP.indexOf(bam) >= 0) { luuPhepToan(bam); return; }
    if (bam >= "0" && bam <= "9") { luuChuSo(bam); return; }
  }

  oBanPhim.addEventListener("click", function (e) {
    var nut = e.target.closest("button[data-bam]");
    if (!nut) return;
    xuLyBam(nut.getAttribute("data-bam"));
  });

  document.addEventListener("keydown", function (e) {
    var phim = e.key;
    var bam = null;
    if (phim >= "0" && phim <= "9") bam = phim;
    else if (phim === "." || phim === "+" || phim === "%" || phim === "(" || phim === ")") bam = phim;
    else if (phim === "-") bam = "−";
    else if (phim === "*" || phim === "x" || phim === "X") bam = "×";
    else if (phim === "/") bam = "÷";
    else if (phim === "Enter" || phim === "=") bam = "=";
    else if (phim === "Backspace") bam = "BS";
    else if (phim === "Escape" || phim === "c" || phim === "C") bam = "C";
    if (!bam) return;
    e.preventDefault();
    if (bam === "BS") { xoaMotKyTu(); return; }
    if (bam === "(" || bam === ")") { bamNgoac(); return; }
    xuLyBam(bam);
  });

  veManHinh();
})();
