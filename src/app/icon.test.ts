import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("favicon", () => {
  it("provides a meaningful Felipe Bastos icon asset", () => {
    const iconPath = join(process.cwd(), "src/app/icon.svg");

    expect(existsSync(iconPath)).toBe(true);

    const icon = readFileSync(iconPath, "utf8");

    expect(icon).toContain("<title>Felipe Bastos favicon</title>");
    expect(icon).toContain(">FB<");
    expect(icon).toContain("#d8b26e");
  });
});
