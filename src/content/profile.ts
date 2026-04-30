import type { Profile } from "@/lib/types";

export const profile: Profile = {
  language: "en",
  name: "Felipe Bastos",
  location: "Feira de Santana, Bahia, Brazil",
  availability: "Remote-friendly senior backend engineering",
  headline: "Senior backend engineer building resilient cloud systems.",
  summary:
    "With over 6 years of experience in high-scale backend engineering, I design cloud-native architectures and event-driven systems with Node.js, TypeScript, AWS, and GraphQL. I currently contribute to the PayPal project at Taller Technologies, using AI-augmented workflows to accelerate delivery while keeping code maintainable, tested, and ready to scale.",
  industries: [
    "Payments",
    "Financial services",
    "Healthcare",
    "Enterprise platforms",
  ],
  metrics: [
    { value: "6+", label: "years building production software" },
    { value: "10x", label: "API response-time improvement delivered" },
    { value: "Millions", label: "users served through platform APIs" },
  ],
  skillGroups: [
    {
      title: "Backend and Cloud",
      items: ["Node.js", "TypeScript", "AWS", "GraphQL", "REST APIs", "Kafka"],
    },
    {
      title: "Architecture",
      items: [
        "Microservices",
        "Event-Driven Design",
        "Domain-Driven Design",
        "Clean Architecture",
      ],
    },
    {
      title: "Quality and Delivery",
      items: ["Jest", "CI/CD", "Observability", "AI-Augmented Workflows"],
    },
    {
      title: "Leadership",
      items: ["Mentorship", "Architecture Ownership", "Cross-Team Delivery"],
    },
  ],
};
