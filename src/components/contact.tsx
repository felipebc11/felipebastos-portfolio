import { ArrowUpRight } from "lucide-react";

import type { Profile, SocialLink } from "@/lib/types";

type ContactProps = {
  profile: Profile;
  links: SocialLink[];
};

export function Contact({ profile, links }: ContactProps) {
  return (
    <section
      className="section contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <p className="eyebrow">{profile.location}</p>
      <div className="contact-section__content">
        <div>
          <h2 id="contact-title">Let&apos;s build resilient systems.</h2>
          <p>{profile.availability}</p>
        </div>
        <div className="contact-links" aria-label="Direct contact and social links">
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
      </div>
    </section>
  );
}
