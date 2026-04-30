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
