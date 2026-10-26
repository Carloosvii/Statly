"use client";

import { useState } from "react";
import Link from "next/link";
import { LEADER_CATEGORIES, getLeaders, type LeaderCategory } from "@/lib/demo-data";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import { ArrowRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./StatsSection.module.css";

const yardsFormat = new Intl.NumberFormat("es-MX");

export function StatsSection() {
  const [category, setCategory] = useState<LeaderCategory>("pase");
  const leaders = getLeaders(category);

  return (
    <section id="estadisticas" className={`${ui.container} ${styles.section}`}>
      <div className={styles.copy}>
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
          {leaders.map(({ player, yards }, index) => (
            <li key={player.id}>
              <Link href={`/jugadores/${player.id}`} className={styles.row}>
                <span className={styles.rank}>{index + 1}</span>
                <TeamBadge team={getTeam(player.teamId)} size={40} />
                <span className={styles.player}>
                  #{player.number} {player.name}
                  <span className={styles.meta}>
                    {player.position} · {getTeam(player.teamId).name}
                  </span>
                </span>
                <span className={styles.yards}>
                  {yardsFormat.format(yards)}
                  <span className={styles.unit}>yds</span>
                </span>
                <span className={styles.chevron}>
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
