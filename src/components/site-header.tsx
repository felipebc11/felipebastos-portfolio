import { Code2 as Github, Link as Linkedin, Mail } from "lucide-react";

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
              rel={link.external ? "noopener noreferrer" : undefined}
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
