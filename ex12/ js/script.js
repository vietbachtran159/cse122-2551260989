(function () {
  "use strict";

  var elNam = document.getElementById("nam");
  var elThang = document.getElementById("thang");
  var elNgay = document.getElementById("ngay");
  var elThu = document.getElementById("thu");
  var elChao = document.getElementById("loi-chao");
  var elLoi = document.getElementById("thong-bao-loi");
  var form = document.getElementById("formlich");
  var oNgay = document.getElementById("o-ngay");
  var oThang = document.getElementById("o-thang");
  var oNam = document.getElementById("o-nam");

  var dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

  function vietHoa(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // Lời chào theo giờ thực tế của máy tính
  function hienLoiChao() {
    var gio = new Date().getHours();
    var chao;
    if (gio < 12) chao = "Chào buổi sáng!";
    else if (gio < 18) chao = "Chào buổi chiều!";
    else chao = "Chào buổi tối!";
    elChao.textContent = chao;
  }

  // Tạo ngày hợp lệ; trả về null nếu ngày không tồn tại (vd 31/02)
  function taoNgay(nam, thang, ngay) {
    var d = new Date(2000, 0, 1);
    d.setFullYear(nam, thang - 1, ngay); // tránh năm 0–99 bị hiểu thành 19xx
    if (d.getFullYear() !== nam || d.getMonth() !== thang - 1 || d.getDate() !== ngay) {
      return null;
    }
    return d;
  }

  function veLich(d) {
    elNam.textContent = d.getFullYear();
    elThang.textContent = "Tháng " + (d.getMonth() + 1);
    elNgay.textContent = d.getDate();
    elThu.textContent = vietHoa(dinhDangThu.format(d));
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var ngay = parseInt(oNgay.value, 10);
    var thang = parseInt(oThang.value, 10);
    var nam = parseInt(oNam.value, 10);

    if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) {
      elLoi.textContent = "Hãy nhập đủ Ngày, Tháng và Năm.";
      return;
    }
    var d = taoNgay(nam, thang, ngay);
    if (!d) {
      elLoi.textContent = "Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại.";
      return;
    }
    elLoi.textContent = "";
    veLich(d);
  });

  // Khởi tạo: hiển thị ngày hôm nay
  var homNay = new Date();
  oNgay.value = homNay.getDate();
  oThang.value = homNay.getMonth() + 1;
  oNam.value = homNay.getFullYear();
  veLich(homNay);
  hienLoiChao();
})();
