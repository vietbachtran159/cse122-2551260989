(function () {
  "use strict";

  var oForm = document.getElementById("form-dang-ky");
  var oKetQua = document.getElementById("ket-qua-dang-ky");
  var oMatKhau = document.getElementById("mat-khau");

  var RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function kiemTraHoTen(giaTri) {
    var ten = giaTri.trim();
    if (ten === "") return "Vui lòng nhập họ và tên";
    if (ten.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return null;
  }

  function kiemTraEmail(giaTri) {
    var email = giaTri.trim();
    if (email === "") return "Vui lòng nhập email";
    var viTriAt = email.indexOf("@");
    if (viTriAt < 0) return "Email không hợp lệ (thiếu ký tự @)";
    if (viTriAt === 0) return "Email không hợp lệ (thiếu tên người dùng)";
    if (email.indexOf("@", viTriAt + 1) >= 0) return "Email không hợp lệ (quá nhiều ký tự @)";
    if (/\s/.test(email)) return "Email không hợp lệ (không được chứa dấu cách)";
    var tenMien = email.slice(viTriAt + 1);
    if (tenMien === "" || tenMien.indexOf(".") < 0) return "Email không hợp lệ (thiếu tên miền)";
    if (!RE_EMAIL.test(email)) return "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)";
    return null;
  }

  function kiemTraMatKhau(giaTri) {
    if (giaTri === "") return "Vui lòng nhập mật khẩu";
    if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
    return null;
  }

  function kiemTraXacNhan(giaTri) {
    if (giaTri === "") return "Vui lòng nhập lại mật khẩu";
    if (giaTri !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
    return null;
  }

  var truong = {
    "ho-ten": {
      input: document.getElementById("ho-ten"),
      tb: document.getElementById("tb-ho-ten"),
      kiemTra: kiemTraHoTen
    },
    "email": {
      input: document.getElementById("email"),
      tb: document.getElementById("tb-email"),
      kiemTra: kiemTraEmail
    },
    "mat-khau": {
      input: oMatKhau,
      tb: document.getElementById("tb-mat-khau"),
      kiemTra: kiemTraMatKhau
    },
    "xac-nhan": {
      input: document.getElementById("xac-nhan"),
      tb: document.getElementById("tb-xac-nhan"),
      kiemTra: kiemTraXacNhan
    }
  };

  function kiemTraTruong(ten) {
    var t = truong[ten];
    var loi = t.kiemTra(t.input.value);
    t.daKiemTra = true;

    t.input.classList.remove("loi", "ok");
    t.tb.classList.remove("loi", "ok");

    if (loi) {
      t.input.classList.add("loi");
      t.tb.classList.add("loi");
      t.tb.textContent = "✗ " + loi;
      return false;
    }

    t.input.classList.add("ok");
    t.tb.classList.add("ok");
    t.tb.textContent = "✓ Hợp lệ";
    return true;
  }

  Object.keys(truong).forEach(function (ten) {
    truong[ten].input.addEventListener("input", function () {
      oKetQua.textContent = "";
      kiemTraTruong(ten);
      // Đổi mật khẩu thì kiểm tra lại ô xác nhận nếu người dùng đã nhập
      if (ten === "mat-khau" && (truong["xac-nhan"].daKiemTra || truong["xac-nhan"].input.value !== "")) {
        kiemTraTruong("xac-nhan");
      }
    });
  });

  oForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var tatCaHopLe = true;
    var oLoiDauTien = null;

    Object.keys(truong).forEach(function (ten) {
      var hopLe = kiemTraTruong(ten);
      if (!hopLe) {
        tatCaHopLe = false;
        if (!oLoiDauTien) oLoiDauTien = truong[ten].input;
      }
    });

    if (tatCaHopLe) {
      oKetQua.className = "tb ok ket-qua";
      oKetQua.textContent = "✓ Đăng ký thành công!";
    } else {
      oKetQua.className = "tb ket-qua";
      oKetQua.textContent = "";
      if (oLoiDauTien) oLoiDauTien.focus();
    }
  });
})();
