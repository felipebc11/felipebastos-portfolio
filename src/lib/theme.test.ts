import { describe, expect, it } from "vitest";

import { getNextTheme, isTheme } from "./theme";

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
});
