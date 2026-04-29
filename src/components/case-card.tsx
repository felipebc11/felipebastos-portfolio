import { ArrowUpRight } from "lucide-react";

import type { PortfolioCase } from "@/lib/types";

type CaseCardProps = {
  item: PortfolioCase;
  index: number;
};

export function CaseCard({ item, index }: CaseCardProps) {
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <article className="case-card">
      <div className="case-index" aria-hidden="true">
        {displayIndex}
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
        <ul className="tech-list" aria-label={`${item.project} technologies`}>
          {item.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        {item.url ? (
          <a
            className="text-link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open project
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        ) : item.accessLabel ? (
          <p className="access-label">{item.accessLabel}</p>
        ) : null}
      </div>
    </article>
  );
}
