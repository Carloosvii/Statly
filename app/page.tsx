import { Hero } from "@/components/Hero";
import { TeamsSection } from "@/components/TeamsSection";
import { StatsSection } from "@/components/StatsSection";
import { PicksSection } from "@/components/PicksSection";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TeamsSection />
      <StatsSection />
      <PicksSection />
      <CtaBand />
    </main>
  );
}
