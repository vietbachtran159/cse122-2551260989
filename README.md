# CSE122 – Phát triển ứng dụng Web cơ bản

## Description (Giới thiệu)

Repository là bộ sưu tập bài tập thực hành môn CSE122 – Phát triển ứng dụng Web cơ bản.
Mỗi bài nằm trong một thư mục riêng `exNN/` (từ `ex01` đến `ex23`, `ex25`) gồm HTML, CSS, JavaScript và hình ảnh
được tổ chức đúng quy chuẩn (`index.html`, `css/style.css`, `js/script.js`, `images/`).
Nội dung bao quát: HTML5 ngữ nghĩa, biểu mẫu, JavaScript tương tác (đồng hồ số, máy tính bỏ túi, to-do list,
kiểm tra dữ liệu biểu mẫu), CSS3 nâng cao (Grid Areas, Flexbox, hiệu ứng ảnh, SVG Filter) và giao diện responsive.

![Ảnh chụp màn hình kết quả Bài 21](docs/ex21-screenshot.png)

## Cấu trúc thư mục

```text
cse122-2551260989/
├── .gitignore
├── package.json
├── README.md
├── docs/
│   ├── screenshot.png
│   ├── ex21-screenshot.png
│   ├── ex22-screenshot.png
│   └── ex23-screenshot.png
├── ex01/ … ex20/
├── ex21/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/
│       ├── LogoTT.gif
│       ├── Nen_banner.jpg
│       ├── Qcao01.gif
│       └── Qcao02.gif
├── ex22/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex23/
│   ├── index.html
│   ├── css/style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       └── 6-phong-nha.jpg
└── ex25/
```

## Installation (Cài đặt)

Dự án chỉ dùng HTML/CSS/JavaScript thuần, không cần cài thêm thư viện hay gói phụ thuộc.
Chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox, Safari) và git để tải mã nguồn:

```bash
git clone https://github.com/vietbachtran159/cse122-2551260989.git
cd cse122-2551260989
```

Nếu muốn chạy qua máy chủ tĩnh (khuyến nghị khi mở bằng đường dẫn tương đối):

```bash
npx serve .
```

## Usage (Cách sử dụng)

Mở trực tiếp tệp `index.html` của từng bài, hoặc duyệt qua `http://localhost:3000/exNN/` khi dùng máy chủ tĩnh:

- `ex01` – `ex12`: HTML5 cơ bản, thẻ ngữ nghĩa, bảng, biểu mẫu và lịch tờ.
- `ex13/index.html`: Đồng hồ số điện tử thời gian thực dùng `setInterval` và bộ ảnh số `00.gif` – `09.gif`.
- `ex14/index.html`: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” dựng bằng CSS Grid.
- `ex15/index.html`: Máy tính bỏ túi đơn giản (bộ phân tích biểu thức an toàn, không dùng `eval`).
- `ex16/index.html`: Ứng dụng quản lý danh sách việc cần làm (To-do List).
- `ex17/index.html`: Kiểm tra dữ liệu biểu mẫu đăng ký bằng JavaScript.
- `ex18`, `ex19`: Bài viết báo chí với Drop Cap, bố cục 2 cột và trang địa danh Mũi Né.
- `ex20/index.html`: Phòng thí nghiệm hiệu ứng ảnh với 13 nút CSS3 Filter, Transform, SVG Filter `#song` và chữ ánh kim.
- `ex21/index.html`: Cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) dựng bằng **CSS Grid Areas**, responsive 1 cột trên di động, dark mode và tương tác chuyển chuyên mục bằng JavaScript ES6+.
- `ex22/index.html`: Chuyển đổi giao diện Sáng / Tối với biến CSS (`:root` / `body.toi`), nút gạt `.cong-gat` (`64px × 32px`), hiệu ứng `transition` mượt và lưu lựa chọn qua `localStorage`.
- `ex23/index.html`: Thư viện ảnh 6 danh thắng Việt Nam dạng lưới 3 cột, cắt tràn khung (`overflow: hidden`), phóng to mượt khi rê chuột (`.o-anh:hover img`) và lớp phủ gradient đáy ảnh (`.lop-phu`).

### Ảnh chụp màn hình Bài 22 & Bài 23

![Ảnh chụp màn hình Bài 22](docs/ex22-screenshot.png)

![Ảnh chụp màn hình Bài 23](docs/ex23-screenshot.png)

## Công nghệ sử dụng

- **HTML5**: thẻ ngữ nghĩa (`header`, `main`, `section`, `figure`, `form`, …), thuộc tính accessibility.
- **CSS3**: biến `:root`, Grid, Flexbox, animation, transition, `filter`, `transform`,
  `background-clip: text`, `mask-image`, media query responsive và dark mode (`prefers-color-scheme`).
- **JavaScript ES6+**: `const`/`let`, arrow function, template literal, destructuring, event delegation.

## Author / Contact (Tác giả – Liên hệ)

- Họ và tên: Trần Việt Bách
- MSSV: 2551260989 – Lớp CSE122, Trường Đại học Thủy Lợi
- GitHub: https://github.com/vietbachtran159
- Repository: https://github.com/vietbachtran159/cse122-2551260989
