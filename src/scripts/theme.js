const THEME_STORAGE_KEY = "@openMusic:theme";

function applyTheme(theme, themeToggleButton) {
  document.documentElement.dataset.theme = theme;
  themeToggleButton.classList.toggle("header__theme-toggle--dark", theme === "dark");
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function initThemeToggle() {
  const themeToggleButton = document.querySelector(".header__theme-toggle");
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";

  applyTheme(savedTheme, themeToggleButton);

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, themeToggleButton);
  });
}
