import type { Metadata } from "next";

const description =
  "Senior backend engineering portfolio for Felipe Bastos, focused on Node.js, TypeScript, AWS, GraphQL, microservices, and resilient cloud systems.";

export const siteMetadata = {
  title: {
    default: "Felipe Bastos | Senior Backend Engineer",
    template: "%s | Felipe Bastos",
  },
  description,
  authors: [{ name: "Felipe Bastos" }],
  creator: "Felipe Bastos",
  openGraph: {
    type: "website",
    title: "Felipe Bastos | Senior Backend Engineer",
    description,
    siteName: "Felipe Bastos",
  },
} satisfies Metadata;
