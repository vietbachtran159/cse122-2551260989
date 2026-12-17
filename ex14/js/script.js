(function () {
  "use strict";

  var KY_QUAN = [
    {
      ten: "Vịnh Hạ Long",
      anh: "images/1-vinh-ha-long.jpg",
      moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
      ten: "Hang Sơn Đoòng",
      anh: "images/2-son-doong.jpg",
      moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
      ten: "Thác Bản Giốc",
      anh: "images/3-thac-ban-gioc.jpg",
      moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
      ten: "Fansipan",
      anh: "images/4-fansipan.jpg",
      moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
      ten: "Đồng bằng sông Cửu Long",
      anh: "images/5-mekong.jpg",
      moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
      ten: "Động Phong Nha",
      anh: "images/6-phong-nha.jpg",
      moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
  ];

  var oLuoi = document.getElementById("luoi-ky-quan");

  KY_QUAN.forEach(function (kyQuan, i) {
    var the = document.createElement("article");
    the.className = "the";

    var anh = document.createElement("img");
    anh.src = kyQuan.anh;
    anh.alt = kyQuan.ten;

    var noiDung = document.createElement("div");
    noiDung.className = "noi-dung";

    var tieuDe = document.createElement("h3");
    tieuDe.textContent = (i + 1) + ". " + kyQuan.ten;

    var moTa = document.createElement("p");
    moTa.textContent = kyQuan.moTa;

    noiDung.appendChild(tieuDe);
    noiDung.appendChild(moTa);
    the.appendChild(anh);
    the.appendChild(noiDung);
    oLuoi.appendChild(the);
  });
})();
