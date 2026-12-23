(() => {
  "use strict";

  const PORTAL_SECTIONS = {
    html: {
      title: "Bài tập HTML cơ bản",
      heading: "Thiết kế trang web có nội dung như sau:",
      topics: [
        {
          label: "Đảo chuỗi",
          org: "Trung Tâm Tin học – ĐH KHTN",
          message: "Chào mừng các bạn đến với ngôn ngữ HTML"
        },
        {
          label: "Phân tích chuỗi",
          org: "Thực hành HTML5 Ngữ nghĩa",
          message: "Sử dụng thẻ header, nav, main, section, article và aside đúng chuẩn"
        },
        {
          label: "Tìm và thay thế",
          org: "Chuẩn hóa cấu trúc tài liệu Web",
          message: "Tổ chức liên kết, biểu mẫu và hình ảnh với đường dẫn tương đối"
        }
      ]
    },
    javascript: {
      title: "Bài tập JavaScript cơ bản",
      heading: "Nội dung thực hành trong chuyên mục:",
      topics: [
        {
          label: "Biến & Toán tử",
          org: "JavaScript ES6+ Cơ bản",
          message: "Ưu tiên const/let, template literal và biểu thức rõ ràng"
        },
        {
          label: "Hàm mũi tên",
          org: "Lập trình hàm hiện đại",
          message: "Tách logic thành các hàm nhỏ gọn, dễ tái sử dụng và kiểm thử"
        },
        {
          label: "Xử lý sự kiện DOM",
          org: "Tương tác phía trình duyệt",
          message: "Dùng addEventListener và event delegation thay vì thuộc tính inline"
        }
      ]
    },
    "js-objects": {
      title: "Các đối tượng trong JavaScript",
      heading: "Nội dung thực hành trong chuyên mục:",
      topics: [
        {
          label: "String & Array",
          org: "Xử lý dữ liệu chuỗi và mảng",
          message: "Vận dụng map, filter, reduce, split, join và destructuring"
        },
        {
          label: "Date & Math",
          org: "Đối tượng tích hợp sẵn",
          message: "Xây dựng đồng hồ số, lịch tờ và máy tính bỏ túi an toàn"
        },
        {
          label: "Object & JSON",
          org: "Quản lý trạng thái ứng dụng",
          message: "Lưu trữ có cấu trúc và đồng bộ giao diện động từ dữ liệu"
        }
      ]
    },
    "modern-css": {
      title: "CSS và bố cục hiện đại",
      heading: "Nội dung thực hành trong chuyên mục:",
      topics: [
        {
          label: "CSS Grid Areas",
          org: "Bố cục cổng thông tin 4 vùng",
          message: "grid-template-areas: \"banner banner banner\" \"menu main qc\""
        },
        {
          label: "Flexbox",
          org: "Căn chỉnh linh hoạt một chiều",
          message: "Kết hợp Flexbox cho thanh tiêu đề, nhóm nút và cột quảng cáo"
        },
        {
          label: "Responsive & Dark Mode",
          org: "Thích ứng đa thiết bị",
          message: "Gộp về 1 cột bằng @media trên di động và hỗ trợ prefers-color-scheme"
        }
      ]
    }
  };

  const menuList = document.getElementById("menu-list");
  const menuLinks = [...menuList.querySelectorAll(".menu-link")];
  const sectionTitle = document.getElementById("section-title");
  const topicList = document.getElementById("topic-list");
  const demoHeading = document.getElementById("demo-heading");
  const demoPreview = document.getElementById("demo-preview");

  if (!menuList || !sectionTitle || !topicList || !demoHeading || !demoPreview) {
    return;
  }

  let activeSectionKey = "html";

  const renderPreview = ({ org, message }) => {
    const orgEl = document.createElement("p");
    orgEl.className = "demo-org";
    orgEl.textContent = org;

    const msgEl = document.createElement("p");
    msgEl.className = "demo-message";
    msgEl.textContent = message;

    demoPreview.replaceChildren(orgEl, msgEl);
  };

  const renderTopics = (topics, activeIndex = 0) => {
    const fragment = document.createDocumentFragment();

    topics.forEach((topic, index) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      const isSelected = index === activeIndex;

      btn.type = "button";
      btn.className = isSelected ? "topic-btn is-active" : "topic-btn";
      btn.dataset.topicIndex = String(index);
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.textContent = topic.label;

      li.appendChild(btn);
      fragment.appendChild(li);
    });

    topicList.replaceChildren(fragment);
  };

  const selectSection = (sectionKey) => {
    const section = PORTAL_SECTIONS[sectionKey];
    if (!section) {
      return;
    }

    activeSectionKey = sectionKey;
    sectionTitle.textContent = section.title;
    demoHeading.textContent = section.heading;
    renderTopics(section.topics, 0);
    renderPreview(section.topics[0]);

    menuLinks.forEach((link) => {
      const isCurrent = link.dataset.section === sectionKey;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  menuList.addEventListener("click", (event) => {
    const link = event.target.closest(".menu-link");
    if (!link) {
      return;
    }
    event.preventDefault();
    selectSection(link.dataset.section);
  });

  topicList.addEventListener("click", (event) => {
    const btn = event.target.closest(".topic-btn");
    if (!btn) {
      return;
    }

    const index = Number(btn.dataset.topicIndex);
    const section = PORTAL_SECTIONS[activeSectionKey];
    if (!section || !section.topics[index]) {
      return;
    }

    const allButtons = topicList.querySelectorAll(".topic-btn");
    allButtons.forEach((item) => {
      const isSelected = item === btn;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    renderPreview(section.topics[index]);
  });

  document.querySelectorAll(".ad-link").forEach((adLink) => {
    adLink.addEventListener("click", (event) => {
      const targetKey = adLink.getAttribute("href")?.replace("#", "");
      if (targetKey && PORTAL_SECTIONS[targetKey]) {
        event.preventDefault();
        selectSection(targetKey);
      }
    });
  });
})();
