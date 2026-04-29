import { describe, expect, it } from "vitest";
import { siteMetadata } from "./seo";

describe("site metadata", () => {
  it("describes Felipe Bastos for search and social previews", () => {
    expect(siteMetadata.title.default).toBe(
      "Felipe Bastos | Senior Backend Engineer",
    );
    expect(siteMetadata.description).toContain("Node.js");
    expect(siteMetadata.openGraph?.description).toContain("AWS");
  });
});
