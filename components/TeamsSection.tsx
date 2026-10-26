"use client";

import { useState } from "react";
import { TEAMS, getTeam, type TeamGroup } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import { ArrowRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./TeamsSection.module.css";

const GROUPS: TeamGroup[] = ["Nones", "Pares"];

export function TeamsSection() {
  const [selectedId, setSelectedId] = useState("pcu");
  const selected = getTeam(selectedId);

  return (
    <section id="equipos" className={`${ui.container} ${styles.section}`}>
      <div className={styles.head}>
        <h2 className={styles.title}>
          Los 14 Grandes.
          <span>Un solo lugar.</span>
        </h2>
        <p className={ui.lede}>Elige un equipo para ver su temporada. Pronto se suman las demás conferencias.</p>
      </div>

      <div className={styles.body}>
        <div className={styles.groups}>
          {GROUPS.map((group) => (
            <div key={group} className={styles.group}>
              <h3 className={styles.groupLabel}>Grupo {group}</h3>
              <div className={styles.grid}>
                {TEAMS.filter((team) => team.group === group).map((team) => {
                  const isSelected = team.id === selectedId;
                  return (
                    <button
                      key={team.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(team.id)}
                      className={styles.team}
                    >
                      <TeamBadge team={team} size={60} className={styles.teamBadge} />
                      <span className={styles.teamName}>{team.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          className={styles.panel}
          style={{ background: selected.color, color: selected.onColor }}
          aria-live="polite"
        >
          <div className={styles.panelTop}>
            <span className={styles.panelGroup}>Grupo {selected.group}</span>
            <span className={styles.panelAbbr}>{selected.abbr}</span>
          </div>
          <div className={styles.panelInfo}>
            <span className={styles.panelName}>{selected.name}</span>
            <span className={styles.panelSchool}>{selected.school}</span>
          </div>
          <a
            href="#estadisticas"
            className={styles.panelLink}
            style={{ background: selected.onColor, color: selected.color }}
          >
            Ver temporada
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
