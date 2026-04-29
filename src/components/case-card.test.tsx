import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PortfolioCase } from "@/lib/types";

import { CaseCard } from "./case-card";

const baseCase: PortfolioCase = {
  slug: "sample-case",
  company: "Sample Company",
  project: "Sample Project",
  role: "Senior Software Engineer",
  industry: "Enterprise platforms",
  period: "2024 - Present",
  summary: "Built resilient systems for internal enterprise users.",
  technologies: ["Node.js", "TypeScript"],
  highlights: ["Improved reliability for a critical workflow."],
};

describe("CaseCard", () => {
  it("renders an access label without an Open project link when the case has no url", () => {
    render(
      <CaseCard
        item={{
          ...baseCase,
          accessLabel: "Internal enterprise platform",
        }}
        index={0}
      />,
    );

    expect(screen.getByText("Internal enterprise platform")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /open project/i }),
    ).not.toBeInTheDocument();
  });

  it("renders an Open project link when the case has a url", () => {
    render(
      <CaseCard
        item={{
          ...baseCase,
          url: "https://example.com",
        }}
        index={0}
      />,
    );

    expect(screen.getByRole("link", { name: /open project/i })).toHaveAttribute(
      "href",
      "https://example.com",
    );
  });
});
