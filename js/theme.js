/**
 * Dark mode:
 * - The initial theme is applied by the inline script in <head> (no flash).
 * - This file handles the toggle button, saves the choice, and follows the
 *   system preference until the visitor picks a theme manually.
 */
(function () {
  "use strict";

  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // Browser UI color (address bar on phones) for each theme
  const THEME_COLORS = {
    light: "#fff8e7",
    dark: "#14120e",
  };

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch (error) {
      // Storage can be blocked (private mode, strict settings)
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      // Ignore: the theme still changes, it just will not be remembered
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", THEME_COLORS[theme]);
    }

    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  // Sync the button state and meta color with the theme set in <head>
  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (toggle) {
    toggle.addEventListener("click", function () {
      const next =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  // Follow system changes only when the visitor has not chosen a theme
  systemQuery.addEventListener("change", function (event) {
    if (!getSavedTheme()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
})();
