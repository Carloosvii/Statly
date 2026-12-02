import type { Metadata } from "next";
import { Suspense } from "react";
import { LeagueView } from "@/components/picks/LeagueView";

export const metadata: Metadata = { title: "Liga de picks" };

// La liga llega como ?id=… porque las ligas creadas viven en el navegador y no se
// pueden generar como páginas estáticas de antemano.
export default function LeaguePage() {
  return (
    <Suspense>
      <LeagueView />
    </Suspense>
  );
}
