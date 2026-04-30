export const THEME_STORAGE_KEY = "felipebastos-theme";

export const themes = ["light", "dark", "system"] as const;

export type Theme = (typeof themes)[number];
export type ResolvedTheme = Exclude<Theme, "system">;

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && themes.includes(value as Theme);
}

export function getNextTheme(current: ResolvedTheme): ResolvedTheme {
  return current === "dark" ? "light" : "dark";
}

export function resolveThemePreference(
  storedTheme: unknown,
  prefersDark: () => boolean,
): ResolvedTheme {
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  try {
    return prefersDark() ? "dark" : "light";
  } catch {
    return "light";
  }
}
