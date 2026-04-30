import type { PortfolioCase } from "@/lib/types";

import { CaseCard } from "./case-card";
import { SectionHeading } from "./section-heading";

type CaseListProps = {
  items: PortfolioCase[];
};

export function CaseList({ items }: CaseListProps) {
  return (
    <section className="section case-list-section" id="cases" aria-labelledby="cases-title">
      <SectionHeading
        id="cases-title"
        eyebrow="Selected work"
        title="Selected work across payments, finance, and healthcare."
        description="A few representative projects where scale, reliability, and delivery discipline mattered."
      />
      <div className="case-list">
        {items.map((item, index) => (
          <CaseCard item={item} index={index} key={item.slug} />
        ))}
      </div>
    </section>
  );
}
