import { describe, expect, it } from "vitest";
import { portfolioCases } from "./cases";
import { socialLinks } from "./links";
import { profile } from "./profile";
import { recommendations } from "./recommendations";

describe("portfolio content", () => {
  it("keeps the profile English-first and recruiter-focused", () => {
    expect(profile.name).toBe("Felipe Bastos");
    expect(profile.language).toBe("en");
    expect(profile.headline).toContain("backend engineer");
    expect(profile.summary).toContain("Node.js");
    expect(profile.summary).toContain("PayPal");
    expect(profile.industries).toEqual([
      "Payments",
      "Financial services",
      "Healthcare",
      "Enterprise platforms",
    ]);
    expect(profile.skillGroups.flatMap((group) => group.items)).toContain(
      "Kafka",
    );
  });

  it("includes the required direct contact links", () => {
    expect(socialLinks.map((link) => link.label)).toEqual([
      "Email",
      "LinkedIn",
      "GitHub",
    ]);
    expect(socialLinks.find((link) => link.label === "GitHub")?.href).toBe(
      "https://github.com/felipebc11",
    );
  });

  it("features the approved cases in order with public access labels", () => {
    expect(portfolioCases.map((item) => item.slug)).toEqual([
      "paypal-taller",
      "natura-credit-card-services",
      "dasa-healthcare-platform",
      "vizir-natura-enterprise-systems",
    ]);

    for (const item of portfolioCases) {
      expect(item.period).toMatch(/\d{4}|Present/);
      expect(item.highlights.length).toBeGreaterThanOrEqual(2);
      expect(item.technologies.length).toBeGreaterThanOrEqual(4);
      expect(item.url ?? item.accessLabel).toBeTruthy();
    }
  });

  it("renders recommendations as a coming-soon state", () => {
    expect(recommendations.status).toBe("coming-soon");
    expect(recommendations.items).toEqual([]);
  });
});
