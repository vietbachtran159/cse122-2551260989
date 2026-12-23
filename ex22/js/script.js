(() => {
  "use strict";

  const STORAGE_KEY = "ex22-theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("theme-status");

  if (!toggleBtn || !statusEl) {
    return;
  }

  const applyTheme = (isDark) => {
    document.body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const initialDark = savedTheme === "dark";
  applyTheme(initialDark);

  toggleBtn.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("toi");
    applyTheme(nextDark);
    localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
  });
})();
