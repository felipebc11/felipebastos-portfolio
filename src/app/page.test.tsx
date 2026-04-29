import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("renders the hero and career snapshot", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /senior backend engineer building resilient cloud systems/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("6+")).toBeInTheDocument();
    expect(screen.getByText(/years building production software/i)).toBeInTheDocument();

    expect(
      screen
        .getAllByRole("link", { name: /linkedin/i })
        .some(
          (link) =>
            link.getAttribute("href") ===
            "https://www.linkedin.com/in/felipe-bastos-b06795166/",
        ),
    ).toBe(true);
  });

  it("renders cases, recommendations, and contact sections", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: /selected work/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("PayPal Platform")).toBeInTheDocument();
    expect(screen.getByText("Credit Card Services")).toBeInTheDocument();
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /let's build resilient systems/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders accessible header navigation and actions", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: "Felipe Bastos home" }),
    ).toHaveAttribute("href", "#top");

    expect(screen.getByRole("link", { name: "Cases" })).toHaveAttribute(
      "href",
      "#cases",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact",
    );

    expect(
      screen.getByRole("button", { name: /switch to/i }),
    ).toBeInTheDocument();

    expect(
      screen
        .getAllByRole("link", { name: "Email" })
        .some(
          (link) =>
            link.getAttribute("href") === "mailto:felipe.cbastos.dev@gmail.com",
        ),
    ).toBe(true);

    expect(
      screen
        .getAllByRole("link", { name: "LinkedIn" })
        .some(
          (link) =>
            link.getAttribute("href") ===
            "https://www.linkedin.com/in/felipe-bastos-b06795166/",
        ),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link", { name: "GitHub" })
        .some((link) => link.getAttribute("href") === "https://github.com/felipebc11"),
    ).toBe(true);

    const linkedInLinks = screen.getAllByRole("link", { name: /linkedin/i });
    const gitHubLinks = screen.getAllByRole("link", { name: /github/i });

    expect(linkedInLinks.length).toBeGreaterThan(0);
    expect(gitHubLinks.length).toBeGreaterThan(0);

    for (const link of [...linkedInLinks, ...gitHubLinks]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
      expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
    }
  });
});
