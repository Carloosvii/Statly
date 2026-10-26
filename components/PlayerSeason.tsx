import { getTeam } from "@/lib/teams";
import type { Player } from "@/lib/players";
import { TeamBadge } from "./TeamBadge";
import styles from "./PlayerSeason.module.css";

export function PlayerSeason({ player }: { player: Player }) {
  return (
    <div className={styles.wrap}>
      <section className={styles.block} aria-labelledby="temporada">
        <h2 id="temporada" className={styles.title}>
          Temporada 2026
        </h2>
        <dl className={styles.tiles}>
          {player.season.map((stat) => (
            <div key={stat.label} className={styles.tile}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.block} aria-labelledby="partidos">
        <h2 id="partidos" className={styles.title}>
          Partido por partido
        </h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Sem.</th>
                <th scope="col">Rival</th>
                <th scope="col">Resultado</th>
                <th scope="col">Estadísticas</th>
              </tr>
            </thead>
            <tbody>
              {player.gamelog.map((row) => {
                const rival = getTeam(row.opponentId);
                return (
                  <tr key={row.week}>
                    <td className={styles.week}>{row.week}</td>
                    <td>
                      <span className={styles.rival}>
                        <span className={styles.vs}>{row.home ? "vs" : "@"}</span>
                        <TeamBadge team={rival} size={28} />
                        {rival.name}
                      </span>
                    </td>
                    <td className={row.result.startsWith("G") ? styles.win : styles.loss}>{row.result}</td>
                    <td className={styles.line}>{row.line}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
