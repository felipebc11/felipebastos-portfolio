import { THEME_STORAGE_KEY } from "@/lib/theme";

const code = `
(function() {
  function prefersDark() {
    return typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }

  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    applyTheme(stored === "light" || stored === "dark" ? stored : (prefersDark() ? "dark" : "light"));
  } catch (error) {
    applyTheme(prefersDark() ? "dark" : "light");
  }
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
