import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { TeamsSection } from "@/components/TeamsSection";
import { StatsSection } from "@/components/StatsSection";
import { PicksSection } from "@/components/PicksSection";
import { CtaBand } from "@/components/CtaBand";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TeamsSection />
        <StatsSection />
        <PicksSection />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
