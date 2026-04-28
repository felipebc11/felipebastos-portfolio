# Felipe Bastos Portfolio Design

Date: 2026-04-28

## Goal

Create a new repository named `felipebastos-portfolio` for Felipe Bastos's personal career portfolio. The repository has been initialized to hold this design spec; implementation will scaffold the Next.js app directly in this existing repository root, not in a nested or separate repo.

The site will present career information, selected portfolio cases, contact links, social links, and a final recommendations section. The first version targets recruiters and hiring managers, with a concise homepage and enough technical credibility for engineering reviewers.

## Audience

Primary audience: recruiters and hiring managers.

Secondary audience: engineering leaders who want quick proof of backend, cloud, architecture, and delivery experience.

The site should communicate seniority, reliability, scale, and pragmatic engineering judgment without feeling like a dense CV.

## Scope

V1 will be a polished single-page portfolio built with Next.js and TypeScript. It will use local typed content files rather than hardcoded page text, so content can later support bilingual variants and case-study detail pages.

In scope:

- English-first content.
- Structure ready for future Portuguese content.
- Minimalist editorial visual direction.
- Light and dark themes.
- System theme preference by default.
- Visible theme toggle.
- Direct contact links only.
- Portfolio cases for PayPal/Taller, Natura &Co, Dasa, and Vizir/Natura.
- Quiet recommendations section with a coming-soon state.
- Vercel-ready deployment structure.

Out of scope for V1:

- Contact form or backend email handling.
- CMS integration.
- Long-form case-study detail pages.
- Full bilingual UI toggle.
- Live LinkedIn recommendation ingestion.

## Visual Direction

Use an editorial minimal style: dark-first, typographic, quiet, and senior. The interface should feel curated and calm, with strong typography, restrained spacing, and no decorative clutter.

The light theme should receive equal care rather than being a simple inversion. Both themes should use high contrast, readable body copy, and consistent surfaces.

Avoid oversized marketing sections, ornate gradients, decorative blobs, and heavy card nesting. The page should feel like a focused professional profile, not a SaaS landing page.

## Page Flow

### Header

The header includes Felipe Bastos, compact navigation anchors, external social links where appropriate, and a theme toggle. It should remain simple and usable on mobile.

### Hero

The hero presents a recruiter-friendly headline, short professional summary, and direct actions for email, LinkedIn, and GitHub.

Working headline direction:

> Senior backend engineer building resilient cloud systems.

The summary should draw from Felipe's LinkedIn/CV:

- 6+ years of high-scale backend engineering.
- Node.js, TypeScript, AWS, GraphQL, microservices, and event-driven systems.
- AI-augmented workflows used to accelerate delivery while preserving maintainability.
- Current work at Taller Technologies on the PayPal project.

### Career Snapshot

This section shows concise proof points:

- 6+ years of experience.
- Backend and cloud specialization.
- Industries: payments, financial services, healthcare, enterprise platforms.
- Core stack: Node.js, TypeScript, AWS, GraphQL, Kafka, Jest, CI/CD.
- Leadership signal: mentoring, architecture ownership, cross-team collaboration.

### Portfolio Cases

V1 features four selected cases in this order.

#### PayPal / Taller

- Role: Senior Software Engineer.
- Period: September 2025 - Present.
- Industry: global digital payments.
- Focus: GraphQL supergraph, Apollo Federation, platform collaboration, high availability.
- Technologies: Node.js, TypeScript, GraphQL, Apollo Federation, Express, Microservices, Playwright, Jest, AI-driven development tools.
- Link treatment: use public company/project context only if direct access is available; otherwise label as a global platform project.

#### Natura &Co Credit Card Services

- Role: Senior Full Stack Software Engineer / technical leadership.
- Period: March 2024 - December 2025.
- Industry: financial services / credit card services.
- Focus: AWS event-driven microservices, credit card services for individuals and businesses, performance, reliability, mentoring.
- Proof points: 10x core API response-time improvement, near-zero error rate across critical services, service playbook, junior developer mentoring.
- Technologies: Node.js, TypeScript, AWS Lambda, SNS, SQS, Event Store, reusable internal libraries, clean code, SOLID.
- Link treatment: internal enterprise platform unless a public product URL is provided.

#### Dasa Healthcare Platform

- Role: Senior Software Engineer.
- Period: March 2022 - January 2024.
- Industry: healthcare.
- Focus: backend leadership for critical health services, event-driven microservices, AKS deployments, CI/CD automation.
- Technologies: Node.js, TypeScript, Kafka, Docker, Kubernetes, Azure Kubernetes Service, Jenkins, React.
- Link treatment: enterprise healthcare systems; public company context only if relevant.

#### Vizir / Natura Enterprise Systems

- Role: Senior Back End Engineer.
- Period: May 2021 - March 2022.
- Industry: enterprise cosmetics / internal business platforms.
- Focus: scalable backend services, clean architecture, DDD, React UIs, test suites, internal users across Latin America and Europe.
- Technologies: Node.js, TypeScript, React, Inversify, Jest, Clean Architecture, Domain-Driven Design.
- Link treatment: internal enterprise platform unless a public URL is provided.

### Recommendations

Include a final section titled around collaborator recommendations. In V1 it renders a quiet coming-soon state instead of fake testimonials or placeholders.

### Contact

Use direct links only:

- Email: `felipe.cbastos.dev@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/felipe-bastos-b06795166/`
- GitHub: `https://github.com/felipebc11`
- Location: Feira de Santana, Bahia, Brazil.
- Remote availability may be included as supporting context.

## Architecture

Use Next.js with the App Router and TypeScript. The app should be scaffolded directly into the existing `felipebastos-portfolio` repository root.

Proposed structure:

```txt
felipebastos-portfolio/
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
    components/
      site-header.tsx
      theme-toggle.tsx
      hero.tsx
      career-snapshot.tsx
      case-list.tsx
      case-card.tsx
      contact.tsx
      recommendations.tsx
    content/
      profile.ts
      cases.ts
      links.ts
      recommendations.ts
    lib/
      types.ts
      seo.ts
```

Content should be data-driven. The initial implementation can keep `src/content/*.ts`, but the types and import boundaries should make a future move to `src/content/en/*` and `src/content/pt/*` straightforward.

No backend services are needed in V1.

## Content Model

Define small typed records such as:

- `Profile`
- `SocialLink`
- `CareerMetric`
- `SkillGroup`
- `PortfolioCase`
- `RecommendationState`

Portfolio cases should include:

- `slug`
- `company`
- `project`
- `role`
- `industry`
- `period`
- `summary`
- `technologies`
- `highlights`
- optional `url`
- optional `accessLabel`

The `period` field is required and should be displayed on each case card.

If `url` is missing, the UI should render `accessLabel` such as "Internal enterprise platform" or "Global platform project" instead of a broken or misleading link.

## Theme Behavior

Default to the visitor's system preference. Provide a visible theme toggle. Persist the user's manual choice when browser storage is available, and gracefully fall back to system preference when it is not.

The first render should avoid obvious theme flicker.

## SEO and Metadata

Add clean metadata for:

- title
- description
- Open Graph title and description
- author
- LinkedIn-friendly sharing defaults

The metadata should emphasize senior backend engineering, Node.js, TypeScript, AWS, microservices, and scalable systems.

## Accessibility and Responsiveness

The page must work well on mobile and desktop. Text should not overlap, buttons should have accessible names, external links should be clear, and theme colors should meet contrast requirements.

The design should use semantic headings, skip overly complex motion, and keep navigation predictable.

## Error Handling and Defensive Rendering

Because V1 is static, error handling is mostly about safe rendering:

- Optional project links render only when present.
- Internal or unavailable apps render honest access labels.
- Recommendations show a deliberate coming-soon state.
- External links use safe attributes.
- Theme persistence handles unavailable browser storage.

## Testing and Verification

Implementation should include:

- TypeScript checks.
- Lint checks.
- Focused tests where useful for content rendering and optional links.
- Manual browser verification for desktop and mobile.
- Dark and light theme verification.
- Metadata verification.
- No text overlap in compact viewports.

## Future Enhancements

Likely next steps after V1:

- Add Portuguese content and a language toggle.
- Add detail pages for portfolio cases using the existing typed case records.
- Replace recommendations coming-soon state with real LinkedIn recommendations.
- Add project images or diagrams only if they clarify the work without making the page noisy.
