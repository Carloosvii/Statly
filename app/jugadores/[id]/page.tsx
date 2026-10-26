import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PLAYERS, getPlayer } from "@/lib/players";
import { PlayerCard } from "@/components/PlayerCard";
import { PlayerSeason } from "@/components/PlayerSeason";
import { ArrowRight } from "@/components/Icons";
import ui from "@/components/ui.module.css";
import styles from "./page.module.css";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PLAYERS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const player = getPlayer((await params).id);
  return { title: player ? `#${player.number} ${player.name}` : "Jugador" };
}

export default async function PlayerPage({ params }: Props) {
  const player = getPlayer((await params).id);
  if (!player) notFound();

  return (
    <main className={`${ui.container} ${styles.page}`}>
      <Link href="/#estadisticas" className={styles.back}>
        <span className={styles.backIcon}>
          <ArrowRight />
        </span>
        Líderes de la temporada
      </Link>
      <PlayerCard player={player} />
      <PlayerSeason player={player} />
    </main>
  );
}
