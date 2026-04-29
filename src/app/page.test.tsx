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
});
