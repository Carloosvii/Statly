import type { Metadata } from "next";
import { LeagueView } from "@/components/picks/LeagueView";

type Props = { params: Promise<{ leagueId: string }> };

export const metadata: Metadata = { title: "Liga de picks" };

export default async function LeaguePage({ params }: Props) {
  const { leagueId } = await params;
  return <LeagueView leagueId={leagueId} />;
}
