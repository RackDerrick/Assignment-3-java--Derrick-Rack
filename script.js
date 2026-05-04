// ── Theme Switcher ──────────────────────────────────────────────
const themeBtn = document.querySelector("#theme-toggle");

if (themeBtn) {
  // Persist theme across pages using localStorage
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
  }

  themeBtn.addEventListener("click", function () {
    // Toggle dark class on body
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}
