"use client";

import { useState } from "react";
import { FRIENDS_BOARD, WEEK_GAMES } from "@/lib/demo-data";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import { Check } from "./Icons";
import ui from "./ui.module.css";
import styles from "./PicksSection.module.css";

type Side = "away" | "home";

export function PicksSection() {
  const [picks, setPicks] = useState<Record<string, Side>>({});
  const [attemptedSave, setAttemptedSave] = useState(false);

  const total = WEEK_GAMES.games.length;
  const made = Object.keys(picks).length;
  const missing = total - made;

  function choose(gameId: string, side: Side) {
    setPicks((current) => ({ ...current, [gameId]: side }));
    setAttemptedSave(false);
  }

  return (
    <section id="picks" className={styles.band}>
      <div className={`${ui.container} ${styles.section}`}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Semana {WEEK_GAMES.week} · Tus picks</h3>
            <span className={styles.counter}>
              {made} de {total}
            </span>
          </div>

          {WEEK_GAMES.games.map((game) => (
            <div key={game.id} className={styles.game}>
              <div className={styles.gameMeta}>
                <span>{game.kickoff}</span>
                <span>{game.tag}</span>
              </div>
              <div className={styles.options} role="group" aria-label={`Ganador: ${game.tag}`}>
                {(["away", "home"] as const).map((side) => {
                  const team = getTeam(side === "away" ? game.awayId : game.homeId);
                  const isPicked = picks[game.id] === side;
                  return (
                    <button
                      key={side}
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() => choose(game.id, side)}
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

          <button type="button" className={`${ui.pillBlue} ${styles.save}`} onClick={() => setAttemptedSave(true)}>
            Guardar picks
          </button>
          {attemptedSave && (
            <p role="status" className={missing === 0 ? styles.ok : styles.warn}>
              {missing === 0
                ? "Picks guardados. Se bloquean al iniciar cada partido."
                : `Te ${missing === 1 ? "falta 1 partido" : `faltan ${missing} partidos`} por elegir.`}
            </p>
          )}
        </div>

        <div className={styles.copy}>
          <span className={ui.eyebrow}>02 — Picks</span>
          <h2 className={`${ui.sectionTitle} ${styles.title}`}>¿Quién sabe más de la Liga Mayor?</h2>
          <p className={`${ui.lede} ${styles.lede}`}>
            Arma un grupo con tus amigos, elige al ganador de cada partido antes de la patada inicial y compitan toda la
            temporada. Sin apuestas: solo el orgullo.
          </p>

          <ol className={styles.board}>
            {FRIENDS_BOARD.entries.map((entry, index) => (
              <li key={entry.name} className={entry.isMe ? `${styles.boardRow} ${styles.me}` : styles.boardRow}>
                <span className={styles.pos}>{index + 1}</span>
                <span className={styles.name}>{entry.name}</span>
                <span className={styles.accuracy}>{entry.accuracy}%</span>
                <span className={styles.points}>{entry.points}</span>
              </li>
            ))}
          </ol>
          <span className={styles.boardNote}>Grupo “{FRIENDS_BOARD.group}” · datos de ejemplo</span>
        </div>
      </div>
    </section>
  );
}
