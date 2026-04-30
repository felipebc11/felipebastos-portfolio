import { THEME_STORAGE_KEY } from "@/lib/theme";

const code = `
(function() {
  function prefersDark() {
    try {
      return typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (error) {
      return false;
    }
  }

  function resolveTheme(stored) {
    if (stored === "light" || stored === "dark") {
      return stored;
    }

    return prefersDark() ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }

  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    applyTheme(resolveTheme(stored));
  } catch (error) {
    applyTheme(resolveTheme());
  }
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
