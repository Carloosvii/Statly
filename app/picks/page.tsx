import type { Metadata } from "next";
import { PicksHub } from "@/components/picks/PicksHub";

export const metadata: Metadata = { title: "Picks" };

export default function PicksPage() {
  return <PicksHub />;
}
