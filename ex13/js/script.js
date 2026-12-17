(function () {
  "use strict";

  var ANH_SO = [];
  for (var i = 0; i < 10; i++) {
    ANH_SO.push("images/0" + i + ".gif");
  }

  var oGioChuc = document.getElementById("gio-chuc");
  var oGioDonVi = document.getElementById("gio-don-vi");
  var oPhutChuc = document.getElementById("phut-chuc");
  var oPhutDonVi = document.getElementById("phut-don-vi");
  var oGiayChuc = document.getElementById("giay-chuc");
  var oGiayDonVi = document.getElementById("giay-don-vi");
  var oLoiChao = document.getElementById("loi-chao");

  // Ánh xạ hai chữ số của một giá trị (0–59) sang ảnh 00.gif … 09.gif
  function veHaiSo(oChuc, oDonVi, giaTri) {
    oChuc.src = ANH_SO[Math.floor(giaTri / 10)];
    oDonVi.src = ANH_SO[giaTri % 10];
  }

  function hienLoiChao(gio) {
    var chao;
    if (gio < 12) chao = "Chào buổi sáng";
    else if (gio < 18) chao = "Chào buổi chiều";
    else chao = "Chào buổi tối";
    oLoiChao.textContent = chao;
  }

  function capNhat() {
    var bayGio = new Date();
    veHaiSo(oGioChuc, oGioDonVi, bayGio.getHours());
    veHaiSo(oPhutChuc, oPhutDonVi, bayGio.getMinutes());
    veHaiSo(oGiayChuc, oGiayDonVi, bayGio.getSeconds());
    hienLoiChao(bayGio.getHours());
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
