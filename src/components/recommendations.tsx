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
      <div className="empty-state">
        <p>Coming soon</p>
      </div>
    </section>
  );
}
