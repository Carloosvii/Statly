import { YEAR_LABELS, getRankings, playerSchool, type Player } from "@/lib/players";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import styles from "./PlayerCard.module.css";

export function PlayerCard({ player }: { player: Player }) {
  const team = getTeam(player.teamId);
  const ranks = getRankings(player);

  const bio = [
    { label: "Edad", value: String(player.age) },
    { label: "Estatura", value: player.heightM.toFixed(2), unit: "m" },
    { label: "Peso", value: String(player.weightKg), unit: "kg" },
    { label: "Año", value: YEAR_LABELS[player.year] },
    { label: "Escuela", value: playerSchool(player) },
  ];

  const rankings = [
    { value: `#${ranks.position}`, label: player.position },
    { value: `#${ranks.overall}`, label: "General" },
    { value: String(ranks.yardsPerGame), label: "Yds/partido" },
    { value: String(ranks.touchdowns), label: "Touchdowns" },
  ];

  return (
    <article className={styles.card} aria-label={`Perfil de ${player.name}`}>
      <div className={styles.media} style={{ background: team.color }}>
        <span className={styles.watermark} style={{ color: team.onColor }} aria-hidden="true">
          {team.abbr}
        </span>
        <span className={styles.jersey} style={{ color: team.onColor }} aria-hidden="true">
          {player.number}
        </span>
        <span className={styles.position}>{player.position}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.nameRow}>
          <h1 className={styles.name}>{player.name}</h1>
          <span className={styles.teamChip}>
            <TeamBadge team={team} size={26} />
            <span>#{player.number}</span>
          </span>
        </div>
        <p className={styles.teamName}>{team.name}</p>

        <dl className={styles.bio}>
          {bio.map((item) => (
            <div key={item.label} className={styles.bioItem}>
              <dt>{item.label}</dt>
              <dd>
                {item.value}
                {item.unit && <span className={styles.unit}>{item.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.rankings}>
          <h2 className={styles.rankingsTitle}>Rankings del jugador</h2>
          <ul className={styles.rankingsList}>
            {rankings.map((r) => (
              <li key={r.label}>
                <span className={styles.rankValue}>{r.value}</span>
                <span className={styles.rankLabel}>{r.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
