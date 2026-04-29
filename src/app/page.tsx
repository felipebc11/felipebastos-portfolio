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
