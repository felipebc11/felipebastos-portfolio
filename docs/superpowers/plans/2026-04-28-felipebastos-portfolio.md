# Felipe Bastos Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished single-page Next.js + TypeScript portfolio for Felipe Bastos using typed local content, light/dark themes, selected portfolio cases, direct contact links, and a recommendations coming-soon section.

**Architecture:** The app is a static App Router site scaffolded directly in the existing `felipebastos-portfolio` repo root. Content lives in typed TypeScript modules under `src/content`, UI is split into focused components under `src/components`, and theme/SEO helpers live under `src/lib`. V1 is a single page, with case records shaped so future detail pages and bilingual content can reuse the same data.

**Tech Stack:** Next.js App Router, React, TypeScript, plain CSS in `src/app/globals.css`, lucide-react icons, Vitest, React Testing Library, ESLint, npm, Vercel.

---

## Source References

- Design spec: `docs/superpowers/specs/2026-04-28-felipebastos-portfolio-design.md`
- Next.js create-next-app options: https://nextjs.org/docs/app/api-reference/cli/create-next-app
- Next.js `src` folder convention: https://nextjs.org/docs/app/api-reference/file-conventions/src-folder
- Next.js static metadata object: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Next.js Vitest setup: https://nextjs.org/docs/app/guides/testing/vitest

## File Structure

Create or modify these root files:

- Create: `package.json` - npm scripts and dependencies.
- Create: `package-lock.json` - npm lockfile.
- Create: `.gitignore` - Next.js, npm, Vercel, and local artifact ignores.
- Create: `next.config.ts` - minimal Next.js config.
- Create: `tsconfig.json` - TypeScript config with `@/*` mapped to `src/*`.
- Create: `next-env.d.ts` - Next.js TypeScript ambient declarations.
- Create: `eslint.config.mjs` - Next.js flat ESLint config.
- Create: `vitest.config.mts` - Vitest + React Testing Library config.
- Create: `vitest.setup.ts` - test DOM matchers.
- Create: `README.md` - concise project overview and commands.

Create these app files:

- Create: `src/app/layout.tsx` - root HTML, metadata, theme boot script, global shell.
- Create: `src/app/page.tsx` - single-page composition.
- Create: `src/app/globals.css` - editorial minimal design system, layout, responsive rules, themes.

Create these content and utility files:

- Create: `src/lib/types.ts` - public content and UI types.
- Create: `src/lib/seo.ts` - metadata constants.
- Create: `src/lib/theme.ts` - theme constants and pure helper functions.
- Create: `src/content/profile.ts` - profile summary, metrics, skills.
- Create: `src/content/links.ts` - email, LinkedIn, GitHub links.
- Create: `src/content/cases.ts` - four portfolio cases.
- Create: `src/content/recommendations.ts` - recommendations coming-soon state.

Create these component files:

- Create: `src/components/site-header.tsx` - top navigation and theme toggle placement.
- Create: `src/components/theme-script.tsx` - no-flicker theme initialization script.
- Create: `src/components/theme-toggle.tsx` - client-side theme toggle.
- Create: `src/components/hero.tsx` - headline, summary, primary links.
- Create: `src/components/career-snapshot.tsx` - metrics, skill groups, industry signal.
- Create: `src/components/case-list.tsx` - portfolio case section.
- Create: `src/components/case-card.tsx` - single case rendering with optional link handling.
- Create: `src/components/recommendations.tsx` - coming-soon section.
- Create: `src/components/contact.tsx` - direct contact/social links.
- Create: `src/components/section-heading.tsx` - reusable section heading.

Create these tests:

- Create: `src/content/content.test.ts` - validates content shape and selected cases.
- Create: `src/lib/theme.test.ts` - validates theme helper behavior.
- Create: `src/lib/seo.test.ts` - validates metadata constants.
- Create: `src/components/case-card.test.tsx` - validates case link/access-label rendering.
- Create: `src/app/page.test.tsx` - validates major page sections render.

## Task 1: Scaffold the Next.js App Shell

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `.gitignore`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `eslint.config.mjs`
- Create: `vitest.config.mts`
- Create: `vitest.setup.ts`
- Create: `README.md`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`

- [ ] **Step 1: Install runtime dependencies**

Run:

```bash
npm install next@latest react@latest react-dom@latest lucide-react
```

Expected: `package.json` and `package-lock.json` exist, with `next`, `react`, `react-dom`, and `lucide-react` in dependencies.

- [ ] **Step 2: Install development dependencies**

Run:

```bash
npm install -D typescript @types/node @types/react @types/react-dom eslint eslint-config-next @eslint/eslintrc vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom vite-tsconfig-paths
```

Expected: dev dependencies are added to `package.json`.

- [ ] **Step 3: Configure npm scripts**

Modify `package.json` so it includes:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

Expected: `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` are defined, even if they fail before files exist.

- [ ] **Step 4: Add root config files**

Create `.gitignore`:

```gitignore
node_modules
.next
out
dist
coverage
.vercel
.env*.local
.DS_Store
.superpowers/
```

Create `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next-env.d.ts`:

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file is automatically generated by Next.js. Do not edit it directly.
```

Create `eslint.config.mjs`:

```js
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
```

Create `vitest.config.mts`:

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
});
```

Create `vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }),
});
```

Expected: root tooling files exist and TypeScript path alias uses `src/*`.

- [ ] **Step 5: Add minimal app files**

Create `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Felipe Bastos",
  description: "Senior backend engineer building resilient cloud systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

Create `src/app/page.tsx`:

```tsx
export default function Home() {
  return <main>Felipe Bastos Portfolio</main>;
}
```

Create `src/app/globals.css`:

```css
:root {
  color-scheme: light dark;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}
```

Expected: the app has a minimal route and can compile before feature work starts.

- [ ] **Step 6: Add README**

Create `README.md`:

```md
# Felipe Bastos Portfolio

Minimal portfolio for Felipe Bastos, built with Next.js, TypeScript, and typed local content.

## Commands

- `npm run dev` - start local development
- `npm run build` - create production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript checks
- `npm test` - run unit tests
```

- [ ] **Step 7: Verify scaffold**

Run:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Expected: `typecheck`, `lint`, and `build` pass. `npm test` may exit with "No test files found" depending on Vitest behavior; if it fails for no tests, add `"passWithNoTests": true` to `vitest.config.mts` temporarily or proceed to Task 2 before committing.

- [ ] **Step 8: Commit scaffold**

Run:

```bash
git add package.json package-lock.json .gitignore next.config.ts tsconfig.json next-env.d.ts eslint.config.mjs vitest.config.mts vitest.setup.ts README.md src/app
git commit -m "chore: scaffold next portfolio app"
```

## Task 2: Add Typed Content Model and Portfolio Data

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/content/profile.ts`
- Create: `src/content/links.ts`
- Create: `src/content/cases.ts`
- Create: `src/content/recommendations.ts`
- Create: `src/content/content.test.ts`

- [ ] **Step 1: Write failing content tests**

Create `src/content/content.test.ts`:

```ts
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
    expect(profile.skillGroups.flatMap((group) => group.items)).toContain("Kafka");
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
npm test -- src/content/content.test.ts
```

Expected: FAIL because `profile`, `socialLinks`, `portfolioCases`, and `recommendations` do not exist yet.

- [ ] **Step 3: Add content types**

Create `src/lib/types.ts`:

```ts
export type SocialLink = {
  label: "Email" | "LinkedIn" | "GitHub";
  href: string;
  external: boolean;
};

export type CareerMetric = {
  value: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Profile = {
  language: "en";
  name: string;
  location: string;
  availability: string;
  headline: string;
  summary: string;
  industries: string[];
  metrics: CareerMetric[];
  skillGroups: SkillGroup[];
};

export type PortfolioCase = {
  slug: string;
  company: string;
  project: string;
  role: string;
  industry: string;
  period: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  url?: string;
  accessLabel?: string;
};

export type RecommendationState = {
  status: "coming-soon";
  title: string;
  description: string;
  items: [];
};
```

- [ ] **Step 4: Add profile and links content**

Create `src/content/profile.ts`:

```ts
import type { Profile } from "@/lib/types";

export const profile: Profile = {
  language: "en",
  name: "Felipe Bastos",
  location: "Feira de Santana, Bahia, Brazil",
  availability: "Remote-friendly senior backend engineering",
  headline: "Senior backend engineer building resilient cloud systems.",
  summary:
    "With over 6 years of experience in high-scale backend engineering, I design cloud-native architectures and event-driven systems with Node.js, TypeScript, AWS, and GraphQL. I currently contribute to the PayPal project at Taller Technologies, using AI-augmented workflows to accelerate delivery while keeping code maintainable, tested, and ready to scale.",
  industries: ["Payments", "Financial services", "Healthcare", "Enterprise platforms"],
  metrics: [
    { value: "6+", label: "years building production software" },
    { value: "10x", label: "API response-time improvement delivered" },
    { value: "Millions", label: "users served through platform APIs" },
  ],
  skillGroups: [
    {
      title: "Backend & Cloud",
      items: ["Node.js", "TypeScript", "AWS", "GraphQL", "REST APIs", "Kafka"],
    },
    {
      title: "Architecture",
      items: ["Microservices", "Event-Driven Design", "DDD", "Clean Architecture"],
    },
    {
      title: "Quality & Delivery",
      items: ["Jest", "CI/CD", "Observability", "AI-Augmented Workflows"],
    },
    {
      title: "Leadership",
      items: ["Mentorship", "Architecture Ownership", "Cross-Team Delivery"],
    },
  ],
};
```

Create `src/content/links.ts`:

```ts
import type { SocialLink } from "@/lib/types";

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:felipe.cbastos.dev@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/felipe-bastos-b06795166/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/felipebc11",
    external: true,
  },
];
```

- [ ] **Step 5: Add portfolio cases and recommendations content**

Create `src/content/cases.ts`:

```ts
import type { PortfolioCase } from "@/lib/types";

export const portfolioCases: PortfolioCase[] = [
  {
    slug: "paypal-taller",
    company: "Taller Technologies",
    project: "PayPal Platform",
    role: "Senior Software Engineer",
    industry: "Global digital payments",
    period: "September 2025 - Present",
    summary:
      "Contributing to a high-scale payments platform through GraphQL supergraph maintenance, platform collaboration, and resilient service delivery.",
    technologies: [
      "Node.js",
      "TypeScript",
      "GraphQL",
      "Apollo Federation",
      "Express",
      "Microservices",
      "Playwright",
      "Jest",
      "AI-Driven Development",
    ],
    highlights: [
      "Maintained a supergraph GraphQL API serving millions of users daily.",
      "Supported shared platform features through cross-team code reviews and documentation.",
      "Used AI-driven development tools to streamline refactoring and improve delivery quality.",
    ],
    accessLabel: "Global platform project",
  },
  {
    slug: "natura-credit-card-services",
    company: "Natura &Co",
    project: "Credit Card Services",
    role: "Senior Full Stack Software Engineer",
    industry: "Financial services",
    period: "March 2024 - December 2025",
    summary:
      "Led technical design and hands-on delivery for credit card services serving individuals and businesses through AWS-based event-driven microservices.",
    technologies: [
      "Node.js",
      "TypeScript",
      "AWS Lambda",
      "SNS",
      "SQS",
      "Event Store",
      "React",
      "Jest",
    ],
    highlights: [
      "Reduced core API response times by over 10x through intelligent caching.",
      "Maintained a near-zero error rate across multiple critical services.",
      "Created service playbooks and mentored junior developers to improve support efficiency.",
    ],
    accessLabel: "Internal enterprise platform",
  },
  {
    slug: "dasa-healthcare-platform",
    company: "Dasa",
    project: "Healthcare Platform",
    role: "Senior Software Engineer",
    industry: "Healthcare",
    period: "March 2022 - January 2024",
    summary:
      "Built and supported scalable cloud-native systems for critical healthcare services, combining backend leadership with DevOps and frontend collaboration.",
    technologies: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Kafka",
      "Docker",
      "Kubernetes",
      "Azure Kubernetes Service",
      "Jenkins",
      "React",
    ],
    highlights: [
      "Led backend delivery for enterprise-grade APIs and event-driven microservices.",
      "Created and maintained Jenkins pipelines for automated builds, tests, and deployments.",
      "Mentored junior and mid-level developers across backend and frontend practices.",
    ],
    accessLabel: "Enterprise healthcare systems",
  },
  {
    slug: "vizir-natura-enterprise-systems",
    company: "Vizir Software Studio",
    project: "Natura Enterprise Systems",
    role: "Senior Back End Engineer",
    industry: "Enterprise platforms",
    period: "May 2021 - March 2022",
    summary:
      "Designed maintainable backend services and React interfaces for Natura enterprise systems used by internal teams across Latin America and Europe.",
    technologies: [
      "Node.js",
      "TypeScript",
      "React",
      "Inversify",
      "Jest",
      "Clean Architecture",
      "Domain-Driven Design",
    ],
    highlights: [
      "Implemented scalable backend services using Clean Architecture and DDD principles.",
      "Built automated Jest suites that enabled safe refactoring and fast feedback.",
      "Collaborated with product, design, and QA teams to deliver internal enterprise features.",
    ],
    accessLabel: "Internal enterprise platform",
  },
];
```

Create `src/content/recommendations.ts`:

```ts
import type { RecommendationState } from "@/lib/types";

export const recommendations: RecommendationState = {
  status: "coming-soon",
  title: "Recommendations from collaborators",
  description:
    "LinkedIn recommendations will be added here soon, with short notes from people who have worked directly with Felipe.",
  items: [],
};
```

- [ ] **Step 6: Run content tests**

Run:

```bash
npm test -- src/content/content.test.ts
```

Expected: PASS.

- [ ] **Step 7: Run broader checks**

Run:

```bash
npm run typecheck
npm run lint
```

Expected: both pass.

- [ ] **Step 8: Commit content model**

Run:

```bash
git add src/lib/types.ts src/content
git commit -m "feat: add typed portfolio content"
```

## Task 3: Add SEO Metadata

**Files:**
- Create: `src/lib/seo.ts`
- Create: `src/lib/seo.test.ts`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Write failing SEO tests**

Create `src/lib/seo.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { siteMetadata } from "./seo";

describe("siteMetadata", () => {
  it("describes Felipe as a senior backend engineer", () => {
    expect(siteMetadata.title.default).toBe(
      "Felipe Bastos | Senior Backend Engineer",
    );
    expect(siteMetadata.description).toContain("Node.js");
    expect(siteMetadata.openGraph?.description).toContain("AWS");
  });
});
```

- [ ] **Step 2: Run SEO test to verify it fails**

Run:

```bash
npm test -- src/lib/seo.test.ts
```

Expected: FAIL because `src/lib/seo.ts` does not exist.

- [ ] **Step 3: Add SEO metadata helper**

Create `src/lib/seo.ts`:

```ts
import type { Metadata } from "next";

export const siteMetadata = {
  title: {
    default: "Felipe Bastos | Senior Backend Engineer",
    template: "%s | Felipe Bastos",
  },
  description:
    "Senior backend engineer specializing in Node.js, TypeScript, AWS, GraphQL, microservices, and resilient cloud systems.",
  authors: [{ name: "Felipe Bastos" }],
  creator: "Felipe Bastos",
  openGraph: {
    type: "website",
    title: "Felipe Bastos | Senior Backend Engineer",
    description:
      "Portfolio of Felipe Bastos: Node.js, TypeScript, AWS, GraphQL, microservices, and high-scale backend engineering.",
    siteName: "Felipe Bastos Portfolio",
  },
} satisfies Metadata;
```

- [ ] **Step 4: Wire metadata into the root layout**

Modify `src/app/layout.tsx`:

```tsx
import { siteMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Run SEO and quality checks**

Run:

```bash
npm test -- src/lib/seo.test.ts
npm run typecheck
npm run lint
```

Expected: all pass.

- [ ] **Step 6: Commit SEO work**

Run:

```bash
git add src/lib/seo.ts src/lib/seo.test.ts src/app/layout.tsx
git commit -m "feat: add portfolio metadata"
```

## Task 4: Implement Theme System

**Files:**
- Create: `src/lib/theme.ts`
- Create: `src/lib/theme.test.ts`
- Create: `src/components/theme-script.tsx`
- Create: `src/components/theme-toggle.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Write failing theme helper tests**

Create `src/lib/theme.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { getNextTheme, isTheme } from "./theme";

describe("theme helpers", () => {
  it("validates supported themes", () => {
    expect(isTheme("light")).toBe(true);
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("system")).toBe(true);
    expect(isTheme("sepia")).toBe(false);
  });

  it("cycles manual themes from the current resolved theme", () => {
    expect(getNextTheme("light")).toBe("dark");
    expect(getNextTheme("dark")).toBe("light");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm test -- src/lib/theme.test.ts
```

Expected: FAIL because `src/lib/theme.ts` does not exist.

- [ ] **Step 3: Add theme helpers**

Create `src/lib/theme.ts`:

```ts
export const THEME_STORAGE_KEY = "felipebastos-theme";

export const themes = ["light", "dark", "system"] as const;

export type Theme = (typeof themes)[number];
export type ResolvedTheme = Exclude<Theme, "system">;

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && themes.includes(value as Theme);
}

export function getNextTheme(current: ResolvedTheme): ResolvedTheme {
  return current === "dark" ? "light" : "dark";
}
```

- [ ] **Step 4: Add no-flicker theme script**

Create `src/components/theme-script.tsx`:

```tsx
import { THEME_STORAGE_KEY } from "@/lib/theme";

const code = `
(function() {
  function prefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = stored === "light" || stored === "dark" ? stored : (prefersDark() ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (error) {
    var fallback = prefersDark() ? "dark" : "light";
    document.documentElement.dataset.theme = fallback;
    document.documentElement.style.colorScheme = fallback;
  }
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
```

- [ ] **Step 5: Add client theme toggle**

Create `src/components/theme-toggle.tsx`:

```tsx
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { getNextTheme, THEME_STORAGE_KEY, type ResolvedTheme } from "@/lib/theme";

function resolveTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return "dark";
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Storage can be unavailable in strict privacy modes.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ResolvedTheme>("dark");

  useEffect(() => {
    setTheme(resolveTheme());
  }, []);

  function toggleTheme() {
    const nextTheme = getNextTheme(theme);
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Keep the in-memory and DOM theme even if persistence is unavailable.
    }
  }

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label={label}>
      <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
    </button>
  );
}
```

- [ ] **Step 6: Wire theme script into layout**

Modify `src/app/layout.tsx` so the script runs before page content:

```tsx
import { ThemeScript } from "@/components/theme-script";
import { siteMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 7: Add theme CSS tokens**

Replace the starter `src/app/globals.css` with theme tokens:

```css
:root {
  color-scheme: light;
  --background: #f6f3ec;
  --foreground: #151515;
  --muted: #5f6268;
  --line: #d8d2c5;
  --panel: #fffcf4;
  --accent: #8f5f2a;
  --accent-contrast: #ffffff;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --background: #0f1115;
  --foreground: #f4f1e8;
  --muted: #b6bac3;
  --line: #303641;
  --panel: #151922;
  --accent: #d8b26e;
  --accent-contrast: #111111;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

a {
  color: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

.icon-button {
  display: inline-flex;
  width: 2.5rem;
  height: 2.5rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
}
```

- [ ] **Step 8: Run theme tests and quality checks**

Run:

```bash
npm test -- src/lib/theme.test.ts
npm run typecheck
npm run lint
```

Expected: all pass.

- [ ] **Step 9: Commit theme system**

Run:

```bash
git add src/lib/theme.ts src/lib/theme.test.ts src/components/theme-script.tsx src/components/theme-toggle.tsx src/app/layout.tsx src/app/globals.css
git commit -m "feat: add light and dark theme system"
```

## Task 5: Build Header, Hero, and Career Snapshot

**Files:**
- Create: `src/components/site-header.tsx`
- Create: `src/components/hero.tsx`
- Create: `src/components/career-snapshot.tsx`
- Create: `src/components/section-heading.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/globals.css`
- Create: `src/app/page.test.tsx`

- [ ] **Step 1: Write failing page render test**

Create `src/app/page.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders the primary portfolio sections", () => {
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
        .some((link) =>
          link.getAttribute("href") ===
          "https://www.linkedin.com/in/felipe-bastos-b06795166/",
        ),
    ).toBe(true);
  });
});
```

- [ ] **Step 2: Run page test to verify it fails**

Run:

```bash
npm test -- src/app/page.test.tsx
```

Expected: FAIL because the homepage still renders only starter text.

- [ ] **Step 3: Add reusable section heading**

Create `src/components/section-heading.tsx`:

```tsx
type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
```

- [ ] **Step 4: Add header**

Create `src/components/site-header.tsx`:

```tsx
import { Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/content/links";
import { ThemeToggle } from "./theme-toggle";

const iconMap = {
  Email: Mail,
  LinkedIn: Linkedin,
  GitHub: Github,
};

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Felipe Bastos home">
        Felipe Bastos
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#cases">Cases</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        {socialLinks.map((link) => {
          const Icon = iconMap[link.label];
          return (
            <a
              className="icon-button"
              href={link.href}
              key={link.label}
              aria-label={link.label}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
            </a>
          );
        })}
        <ThemeToggle />
      </div>
    </header>
  );
}
```

- [ ] **Step 5: Add hero and career snapshot**

Create `src/components/hero.tsx`:

```tsx
import { ArrowUpRight } from "lucide-react";
import type { Profile, SocialLink } from "@/lib/types";

type HeroProps = {
  profile: Profile;
  links: SocialLink[];
};

export function Hero({ profile, links }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <p className="eyebrow">{profile.availability}</p>
      <h1 id="hero-title">{profile.headline}</h1>
      <p className="hero-summary">{profile.summary}</p>
      <div className="hero-actions">
        {links.map((link) => (
          <a
            className="text-link"
            href={link.href}
            key={link.label}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
```

Create `src/components/career-snapshot.tsx`:

```tsx
import type { Profile } from "@/lib/types";
import { SectionHeading } from "./section-heading";

type CareerSnapshotProps = {
  profile: Profile;
};

export function CareerSnapshot({ profile }: CareerSnapshotProps) {
  return (
    <section className="section" aria-labelledby="career-title">
      <SectionHeading
        id="career-title"
        eyebrow="Career snapshot"
        title="Backend, cloud, and architecture focus."
        description="A concise view of the experience recruiters usually need first."
      />
      <div className="metrics-grid">
        {profile.metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
      <div className="industry-strip" aria-label="Industries">
        {profile.industries.map((industry) => (
          <span key={industry}>{industry}</span>
        ))}
      </div>
      <div className="skill-grid">
        {profile.skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Compose page**

Modify `src/app/page.tsx`:

```tsx
import { CareerSnapshot } from "@/components/career-snapshot";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/links";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="site-main">
        <Hero profile={profile} links={socialLinks} />
        <CareerSnapshot profile={profile} />
      </main>
    </>
  );
}
```

- [ ] **Step 7: Add layout CSS for header, hero, and snapshot**

Extend `src/app/globals.css` with:

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem clamp(1rem, 4vw, 3rem);
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--background) 90%, transparent);
  backdrop-filter: blur(16px);
}

.brand,
.site-nav a,
.text-link {
  text-decoration: none;
}

.brand {
  font-weight: 700;
}

.site-nav,
.header-actions,
.hero-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.site-nav a {
  color: var(--muted);
  font-size: 0.95rem;
}

.site-main {
  width: min(1120px, calc(100% - 2rem));
  margin: 0 auto;
}

.hero {
  min-height: calc(100svh - 5rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(4rem, 10vw, 8rem) 0;
}

.eyebrow {
  margin: 0 0 1rem;
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 13ch;
  margin: 0;
  font-size: clamp(3.5rem, 12vw, 8.8rem);
  line-height: 0.95;
}

.hero-summary {
  max-width: 720px;
  margin: 1.5rem 0 0;
  color: var(--muted);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.6;
}

.hero-actions {
  margin-top: 2rem;
  flex-wrap: wrap;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border-bottom: 1px solid var(--line);
  color: var(--foreground);
  font-weight: 700;
}

.section {
  padding: clamp(4rem, 8vw, 7rem) 0;
  border-top: 1px solid var(--line);
}

.section-heading {
  max-width: 720px;
  margin-bottom: 2rem;
}

.section-heading h2 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1;
}

.section-heading p:not(.eyebrow) {
  color: var(--muted);
  line-height: 1.7;
}

.metrics-grid,
.skill-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.industry-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.5rem 0 2rem;
}

.industry-strip span {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.45rem 0.7rem;
  color: var(--muted);
}

.metric,
.skill-group {
  border-top: 1px solid var(--line);
  padding-top: 1rem;
}

.metric strong {
  display: block;
  font-size: 2rem;
}

.metric span,
.skill-group li {
  color: var(--muted);
}

.skill-group ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0;
  margin: 1rem 0 0;
  list-style: none;
}

.skill-group li {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.4rem 0.65rem;
}

@media (max-width: 760px) {
  .site-header {
    grid-template-columns: 1fr auto;
  }

  .site-nav {
    display: none;
  }

  .header-actions {
    gap: 0.4rem;
  }

  .hero h1 {
    font-size: clamp(3.1rem, 17vw, 5.6rem);
  }

  .metrics-grid,
  .skill-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 8: Run page tests and checks**

Run:

```bash
npm test -- src/app/page.test.tsx
npm run typecheck
npm run lint
```

Expected: all pass.

- [ ] **Step 9: Commit header and hero**

Run:

```bash
git add src/components/site-header.tsx src/components/hero.tsx src/components/career-snapshot.tsx src/components/section-heading.tsx src/app/page.tsx src/app/globals.css src/app/page.test.tsx
git commit -m "feat: add portfolio hero and career snapshot"
```

## Task 6: Build Portfolio Cases, Recommendations, and Contact

**Files:**
- Create: `src/components/case-card.tsx`
- Create: `src/components/case-list.tsx`
- Create: `src/components/recommendations.tsx`
- Create: `src/components/contact.tsx`
- Create: `src/components/case-card.test.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.test.tsx`

- [ ] **Step 1: Write failing case card tests**

Create `src/components/case-card.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PortfolioCase } from "@/lib/types";
import { CaseCard } from "./case-card";

const baseCase: PortfolioCase = {
  slug: "sample",
  company: "Sample Company",
  project: "Sample Project",
  role: "Senior Software Engineer",
  industry: "Payments",
  period: "2025 - Present",
  summary: "A concise project summary.",
  technologies: ["Node.js", "TypeScript", "AWS", "GraphQL"],
  highlights: ["Built a resilient API.", "Improved delivery quality."],
  accessLabel: "Internal enterprise platform",
};

describe("CaseCard", () => {
  it("renders access labels when a public URL is unavailable", () => {
    render(<CaseCard item={baseCase} index={0} />);
    expect(screen.getByText("Internal enterprise platform")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /open project/i })).not.toBeInTheDocument();
  });

  it("renders a public URL when provided", () => {
    render(
      <CaseCard
        item={{ ...baseCase, url: "https://example.com", accessLabel: undefined }}
        index={0}
      />,
    );

    expect(screen.getByRole("link", { name: /open project/i })).toHaveAttribute(
      "href",
      "https://example.com",
    );
  });
});
```

- [ ] **Step 2: Run case test to verify it fails**

Run:

```bash
npm test -- src/components/case-card.test.tsx
```

Expected: FAIL because `CaseCard` does not exist.

- [ ] **Step 3: Add case card**

Create `src/components/case-card.tsx`:

```tsx
import { ArrowUpRight } from "lucide-react";
import type { PortfolioCase } from "@/lib/types";

type CaseCardProps = {
  item: PortfolioCase;
  index: number;
};

export function CaseCard({ item, index }: CaseCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="case-card">
      <div className="case-index" aria-hidden="true">
        {number}
      </div>
      <div className="case-content">
        <p className="case-meta">
          {item.company} / {item.industry} / {item.period}
        </p>
        <h3>
          {item.project}
          <span>{item.role}</span>
        </h3>
        <p>{item.summary}</p>
        <ul className="case-highlights">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="tech-list" aria-label={`${item.project} technologies`}>
          {item.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        {item.url ? (
          <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
            Open project <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ) : (
          <span className="access-label">{item.accessLabel}</span>
        )}
      </div>
    </article>
  );
}
```

- [ ] **Step 4: Add case list, recommendations, and contact**

Create `src/components/case-list.tsx`:

```tsx
import type { PortfolioCase } from "@/lib/types";
import { CaseCard } from "./case-card";
import { SectionHeading } from "./section-heading";

type CaseListProps = {
  items: PortfolioCase[];
};

export function CaseList({ items }: CaseListProps) {
  return (
    <section className="section" id="cases" aria-labelledby="cases-title">
      <SectionHeading
        id="cases-title"
        eyebrow="Portfolio cases"
        title="Selected work across payments, financial services, healthcare, and enterprise systems."
        description="Each case focuses on architecture, reliability, delivery, and the technologies used."
      />
      <div className="case-list">
        {items.map((item, index) => (
          <CaseCard item={item} index={index} key={item.slug} />
        ))}
      </div>
    </section>
  );
}
```

Create `src/components/recommendations.tsx`:

```tsx
import type { RecommendationState } from "@/lib/types";
import { SectionHeading } from "./section-heading";

type RecommendationsProps = {
  recommendations: RecommendationState;
};

export function Recommendations({ recommendations }: RecommendationsProps) {
  return (
    <section className="section" aria-labelledby="recommendations-title">
      <SectionHeading
        id="recommendations-title"
        eyebrow="Recommendations"
        title={recommendations.title}
        description={recommendations.description}
      />
      <div className="empty-state">Coming soon</div>
    </section>
  );
}
```

Create `src/components/contact.tsx`:

```tsx
import { ArrowUpRight } from "lucide-react";
import type { Profile, SocialLink } from "@/lib/types";

type ContactProps = {
  profile: Profile;
  links: SocialLink[];
};

export function Contact({ profile, links }: ContactProps) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">{profile.location}</p>
      <h2 id="contact-title">Let&apos;s build resilient systems.</h2>
      <p>{profile.availability}</p>
      <div className="hero-actions">
        {links.map((link) => (
          <a
            className="text-link"
            href={link.href}
            key={link.label}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose complete page**

Modify `src/app/page.tsx`:

```tsx
import { CareerSnapshot } from "@/components/career-snapshot";
import { CaseList } from "@/components/case-list";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Recommendations } from "@/components/recommendations";
import { SiteHeader } from "@/components/site-header";
import { portfolioCases } from "@/content/cases";
import { socialLinks } from "@/content/links";
import { profile } from "@/content/profile";
import { recommendations } from "@/content/recommendations";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="site-main">
        <Hero profile={profile} links={socialLinks} />
        <CareerSnapshot profile={profile} />
        <CaseList items={portfolioCases} />
        <Recommendations recommendations={recommendations} />
        <Contact profile={profile} links={socialLinks} />
      </main>
    </>
  );
}
```

- [ ] **Step 6: Extend page test for full sections**

Modify `src/app/page.test.tsx` so the existing test also asserts:

```tsx
expect(screen.getByRole("heading", { name: /selected work/i })).toBeInTheDocument();
expect(screen.getByText("PayPal Platform")).toBeInTheDocument();
expect(screen.getByText("Credit Card Services")).toBeInTheDocument();
expect(screen.getByText("Coming soon")).toBeInTheDocument();
expect(screen.getByRole("heading", { name: /let's build resilient systems/i })).toBeInTheDocument();
```

- [ ] **Step 7: Add CSS for cases, recommendations, and contact**

Extend `src/app/globals.css` with:

```css
.case-list {
  display: grid;
  gap: 2rem;
}

.case-card {
  display: grid;
  grid-template-columns: 5rem 1fr;
  gap: clamp(1rem, 4vw, 3rem);
  padding: 2rem 0;
  border-top: 1px solid var(--line);
}

.case-index,
.case-meta,
.access-label {
  color: var(--muted);
  font-size: 0.85rem;
}

.case-content h3 {
  margin: 0;
  font-size: clamp(1.6rem, 3vw, 2.7rem);
  line-height: 1.05;
}

.case-content h3 span {
  display: block;
  margin-top: 0.5rem;
  color: var(--muted);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.4;
}

.case-content p {
  max-width: 780px;
  color: var(--muted);
  line-height: 1.7;
}

.case-highlights {
  display: grid;
  gap: 0.5rem;
  max-width: 760px;
  margin: 1.25rem 0;
  padding-left: 1.2rem;
  color: var(--foreground);
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.25rem 0;
}

.tech-list span,
.access-label,
.empty-state {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.45rem 0.7rem;
}

.empty-state {
  display: inline-flex;
  color: var(--muted);
}

.contact-section {
  min-height: 60svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(4rem, 8vw, 7rem) 0;
  border-top: 1px solid var(--line);
}

.contact-section h2 {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(3rem, 10vw, 7rem);
  line-height: 0.98;
}

.contact-section p:not(.eyebrow) {
  color: var(--muted);
}

@media (max-width: 760px) {
  .case-card {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 8: Run section tests and checks**

Run:

```bash
npm test -- src/components/case-card.test.tsx src/app/page.test.tsx
npm run typecheck
npm run lint
```

Expected: all pass.

- [ ] **Step 9: Commit page sections**

Run:

```bash
git add src/components/case-card.tsx src/components/case-list.tsx src/components/recommendations.tsx src/components/contact.tsx src/components/case-card.test.tsx src/app/page.tsx src/app/page.test.tsx src/app/globals.css
git commit -m "feat: add cases recommendations and contact"
```

## Task 7: Polish Editorial Styling and Responsive Behavior

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx` if font or body class adjustments are needed.

- [ ] **Step 1: Review current page visually**

Run:

```bash
npm run dev
```

Open the local URL shown by Next.js, usually `http://localhost:3000`.

Expected: page loads with all sections visible.

- [ ] **Step 2: Check desktop dark theme**

In the browser, verify:

- Header does not cover content.
- Hero fits the first viewport and hints at the next section.
- Editorial typography feels calm and senior.
- Case cards are readable and not nested inside decorative card shells.
- Recommendations coming-soon state is quiet.

Expected: no overlaps, clipped text, or unreadable contrast.

- [ ] **Step 3: Check desktop light theme**

Use the theme toggle.

Expected: light theme is polished, not a raw inversion; text contrast remains strong.

- [ ] **Step 4: Check mobile viewport**

Use a mobile viewport around `390x844`.

Expected:

- Header actions fit without wrapping badly.
- Hero headline stays inside the viewport width.
- Metrics and skill groups stack cleanly.
- Case cards stack cleanly.
- Contact heading does not overlap links.

- [ ] **Step 5: Apply final CSS fixes**

If issues are found, update only `src/app/globals.css`. Prefer responsive constraints such as `max-width`, `clamp`, grid changes, and spacing adjustments. Do not add new features.

- [ ] **Step 6: Run all local checks**

Run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

Expected: all pass.

- [ ] **Step 7: Commit polish**

Run:

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "style: polish portfolio responsive design"
```

If no file changes were needed, skip the commit and note that visual QA required no polish patch.

## Task 8: Final Verification and Delivery

**Files:**
- Modify: `README.md` if commands or project details changed.

- [ ] **Step 1: Run complete verification**

Run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
git status --short
```

Expected:

- Tests pass.
- TypeScript passes.
- ESLint passes.
- Production build passes.
- `git status --short` shows no unexpected files.

- [ ] **Step 2: Start development server for user review**

Run:

```bash
npm run dev
```

Expected: Next.js prints a local URL, usually `http://localhost:3000`.

- [ ] **Step 3: Verify browser behavior**

Open the local URL and confirm:

- `Felipe Bastos` appears in the header.
- Hero headline reads "Senior backend engineer building resilient cloud systems."
- Email, LinkedIn, and GitHub links work.
- All four cases render in the approved order.
- Cases without public URLs show honest access labels.
- Theme toggle switches light and dark.
- A refresh keeps the selected manual theme.
- Recommendations show "Coming soon".

- [ ] **Step 4: Update README if needed**

If implementation details differ from the initial README, update `README.md` and run:

```bash
npm run lint
```

Expected: lint still passes.

- [ ] **Step 5: Final commit**

If any final README or polish changes were made, run:

```bash
git add README.md src/app/globals.css
git commit -m "docs: update portfolio usage notes"
```

If no final changes were needed, skip this commit.

- [ ] **Step 6: Report outcome**

Final response should include:

- Local URL for the running dev server.
- Verification commands that passed.
- Any commands that could not be run and why.
- The most recent commit hash.
