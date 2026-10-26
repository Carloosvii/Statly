"use client";

import { useState } from "react";
import Link from "next/link";
import { FRIENDS_BOARD } from "@/lib/demo-data";
import { CURRENT_WEEK, getWeekGames, type Side } from "@/lib/schedule";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import { ArrowUpRight, Check } from "./Icons";
import ui from "./ui.module.css";
import styles from "./PicksSection.module.css";

// Vista previa de la semana en curso; los picks se guardan dentro de una liga en /picks.
const PREVIEW_GAMES = getWeekGames(CURRENT_WEEK).slice(0, 3);

export function PicksSection() {
  const [picks, setPicks] = useState<Record<string, Side>>({});
  const made = Object.keys(picks).length;

  return (
    <section id="picks" className={styles.band}>
      <div className={`${ui.container} ${styles.section}`}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Semana {CURRENT_WEEK} · Tus picks</h3>
            <span className={styles.counter}>
              {made} de {PREVIEW_GAMES.length}
            </span>
          </div>

          {PREVIEW_GAMES.map((game) => (
            <div key={game.id} className={styles.game}>
              <div className={styles.gameMeta}>
                <span>{game.kickoff}</span>
                <span>Liga Mayor</span>
              </div>
              <div className={styles.options} role="group" aria-label="Elige al ganador">
                {(["away", "home"] as const).map((side) => {
                  const team = getTeam(side === "away" ? game.awayId : game.homeId);
                  const isPicked = picks[game.id] === side;
                  return (
                    <button
                      key={side}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() => setPicks((current) => ({ ...current, [game.id]: side }))}
                      className={styles.option}
                    >
                      <TeamBadge team={team} size={36} />
                      <span className={styles.optionName}>{team.name}</span>
                      {isPicked && <Check />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <Link href="/picks" className={`${ui.pillBlue} ${styles.save}`}>
            Guardar en una liga
            <ArrowUpRight />
          </Link>
        </div>

        <div className={styles.copy}>
          <h2 className={`${ui.sectionTitle} ${styles.title}`}>¿Quién sabe más de la Liga Mayor?</h2>
          <p className={`${ui.lede} ${styles.lede}`}>
            Crea una liga con tus amigos o únete a las más populares, elige al ganador de cada partido antes de la
            patada inicial y compitan toda la temporada. Sin apuestas: solo el orgullo.
          </p>

          <ol className={styles.board}>
            {FRIENDS_BOARD.map((entry, index) => (
              <li key={entry.name} className={entry.isMe ? `${styles.boardRow} ${styles.me}` : styles.boardRow}>
                <span className={styles.pos}>{index + 1}</span>
                <span className={styles.name}>{entry.name}</span>
                <span className={styles.accuracy}>{entry.accuracy}%</span>
                <span className={styles.points}>{entry.points}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
