import "./themeToggle.scss";

/*
  Light / dark switch. The theme lives in <html data-theme>, set before first
  paint by the inline script in index.html. Both icons are always rendered and
  CSS picks one, so the prerendered HTML matches whatever the visitor chose.
*/
const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", next === "dark" ? "#1E1219" : "#F3F0ED");
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage blocked: the choice just won't be remembered
  }
};

const ThemeToggle = () => (
  <button type="button" className="theme-btn" onClick={toggleTheme} aria-label="Switch between light and dark mode" title="Light / dark">
    <svg className="ic-moon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
    <svg className="ic-sun" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </svg>
  </button>
);

export default ThemeToggle;
