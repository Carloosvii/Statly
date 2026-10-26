"use client";

import { useState } from "react";
import { LEADERS, LEADER_CATEGORIES, type LeaderCategory } from "@/lib/demo-data";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import ui from "./ui.module.css";
import styles from "./StatsSection.module.css";

const yardsFormat = new Intl.NumberFormat("es-MX");

export function StatsSection() {
  const [category, setCategory] = useState<LeaderCategory>("pase");
  const leaders = LEADERS[category];
  const max = leaders[0].yards;
  const unit = LEADER_CATEGORIES.find((c) => c.id === category)?.unit;

  return (
    <section id="estadisticas" className={`${ui.container} ${styles.section}`}>
      <div className={styles.copy}>
        <span className={ui.eyebrow}>01 — Estadísticas</span>
        <h2 className={ui.sectionTitle}>Cada jugador tiene su historia en números.</h2>
        <p className={ui.lede}>
          Pases, acarreos, recepciones y defensiva, partido por partido. Líderes por categoría y perfiles que un jugador
          puede compartir con su coach o con un reclutador.
        </p>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHead}>
          <h3 className={styles.cardTitle}>Líderes de la temporada</h3>
          <div className={styles.tabs} role="group" aria-label="Categoría">
            {LEADER_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === category}
                onClick={() => setCategory(c.id)}
                className={styles.tab}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <ol className={styles.list}>
          {leaders.map((leader, index) => {
            const team = getTeam(leader.teamId);
            return (
              <li key={`${category}-${leader.number}`} className={styles.row}>
                <span className={styles.rank}>{index + 1}</span>
                <TeamBadge team={team} size={40} />
                <div className={styles.rowBody}>
                  <div className={styles.rowTop}>
                    <span className={styles.player}>
                      {leader.number} {leader.name}
                    </span>
                    <span className={styles.yards}>{yardsFormat.format(leader.yards)}</span>
                  </div>
                  <div className={styles.track}>
                    <div className={styles.bar} style={{ width: `${Math.round((leader.yards / max) * 100)}%` }} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className={styles.foot}>
          <span>{unit}</span>
          <span>Datos de ejemplo</span>
        </div>
      </div>
    </section>
  );
}
