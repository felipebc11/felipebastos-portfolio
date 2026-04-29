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
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
