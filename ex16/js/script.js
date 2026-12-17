(function () {
  "use strict";

  var oForm = document.getElementById("thanh-nhap");
  var oInput = document.getElementById("o-viec-moi");
  var oDanhSach = document.getElementById("danh-sach");
  var oChanTrang = document.getElementById("chan-trang");
  var oTrong = document.getElementById("trong");

  var congViec = [];

  function veDanhSach() {
    oDanhSach.innerHTML = "";

    congViec.forEach(function (viec, i) {
      var li = document.createElement("li");
      if (viec.xong) li.className = "done";
      li.setAttribute("data-chi-so", i);

      var oKiem = document.createElement("span");
      oKiem.className = "o-kiem";
      oKiem.setAttribute("aria-hidden", "true");

      var ten = document.createElement("span");
      ten.className = "ten-viec";
      ten.textContent = viec.ten;

      var nutXoa = document.createElement("button");
      nutXoa.type = "button";
      nutXoa.className = "nut-xoa";
      nutXoa.textContent = "Xoá";

      li.appendChild(oKiem);
      li.appendChild(ten);
      li.appendChild(nutXoa);
      oDanhSach.appendChild(li);
    });

    oTrong.hidden = congViec.length > 0;

    var chuaXong = congViec.filter(function (viec) {
      return !viec.xong;
    }).length;
    oChanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
  }

  oForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var ten = oInput.value.trim();
    if (ten === "") {
      oInput.focus();
      return;
    }
    congViec.push({ ten: ten, xong: false });
    oInput.value = "";
    oInput.focus();
    veDanhSach();
  });

  oDanhSach.addEventListener("click", function (event) {
    var li = event.target.closest("li[data-chi-so]");
    if (!li) return;
    var chiSo = parseInt(li.getAttribute("data-chi-so"), 10);
    if (event.target.closest(".nut-xoa")) {
      congViec.splice(chiSo, 1);
    } else {
      congViec[chiSo].xong = !congViec[chiSo].xong;
    }
    veDanhSach();
  });

  veDanhSach();
})();
