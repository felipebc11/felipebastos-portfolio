import { CareerSnapshot } from "@/components/career-snapshot";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { socialLinks } from "@/content/links";
import { profile } from "@/content/profile";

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
