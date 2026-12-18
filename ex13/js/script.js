(() => {
  "use strict";

  const ANH_SO = Array.from({ length: 10 }, (_, i) => `images/${String(i).padStart(2, "0")}.gif`);

  const oChuc = {
    gio: document.getElementById("gio-chuc"),
    phut: document.getElementById("phut-chuc"),
    giay: document.getElementById("giay-chuc"),
  };
  const oDonVi = {
    gio: document.getElementById("gio-don-vi"),
    phut: document.getElementById("phut-don-vi"),
    giay: document.getElementById("giay-don-vi"),
  };
  const oLoiChao = document.getElementById("loi-chao");

  // Ánh xạ hai chữ số của một giá trị (0–59) sang ảnh 00.gif … 09.gif
  const veHaiSo = (oChucEl, oDonViEl, giaTri) => {
    oChucEl.src = ANH_SO[Math.floor(giaTri / 10)];
    oDonViEl.src = ANH_SO[giaTri % 10];
  };

  const layLoiChao = (gio) => {
    if (gio < 12) return "Chào buổi sáng";
    if (gio < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  };

  const capNhat = () => {
    const bayGio = new Date();
    const [gio, phut, giay] = [bayGio.getHours(), bayGio.getMinutes(), bayGio.getSeconds()];
    veHaiSo(oChuc.gio, oDonVi.gio, gio);
    veHaiSo(oChuc.phut, oDonVi.phut, phut);
    veHaiSo(oChuc.giay, oDonVi.giay, giay);
    oLoiChao.textContent = layLoiChao(gio);
  };

  capNhat();
  setInterval(capNhat, 1000);
})();
