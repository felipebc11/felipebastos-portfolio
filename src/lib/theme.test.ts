import { describe, expect, it } from "vitest";

import { getNextTheme, isTheme, resolveThemePreference } from "./theme";

describe("theme helpers", () => {
  it("recognizes supported themes", () => {
    expect(isTheme("light")).toBe(true);
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("system")).toBe(true);
    expect(isTheme("sepia")).toBe(false);
  });

  it("toggles between resolved light and dark themes", () => {
    expect(getNextTheme("light")).toBe("dark");
    expect(getNextTheme("dark")).toBe("light");
  });

  it("resolves stored themes before system preference", () => {
    expect(resolveThemePreference("light", () => true)).toBe("light");
    expect(resolveThemePreference("dark", () => false)).toBe("dark");
  });

  it("falls back to light when system preference cannot be read", () => {
    expect(
      resolveThemePreference("system", () => {
        throw new Error("matchMedia unavailable");
      }),
    ).toBe("light");
  });
});
