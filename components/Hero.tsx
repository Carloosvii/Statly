import Image from "next/image";
import heroImage from "@/public/images/homepage_1.jpg";
import { getTeam } from "@/lib/teams";
import { TeamBadge } from "./TeamBadge";
import { ArrowUpRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./Hero.module.css";

export function Hero() {
  const home = getTeam("pcu");
  const away = getTeam("agb");

  return (
    <section id="inicio" className={`${ui.container} ${styles.hero}`}>
      <div className={styles.copy}>
        <p className={styles.kicker}>Liga Mayor ONEFA · Temporada 2026</p>
        <h1 className={styles.title}>
          Cada yarda <span>cuenta.</span>
        </h1>
        <div className={styles.bottom}>
          <p className={styles.lead}>
            Estadísticas de cada jugador, resultados y picks entre amigos para los 14 Grandes. Todo capturado jugada
            por jugada desde la transmisión.
          </p>
          <div className={styles.ctas}>
            <a href="#picks" className={ui.pillBlue}>
              Haz tus picks
              <ArrowUpRight />
            </a>
            <a href="#estadisticas" className={ui.pillOutline}>
              Ver estadísticas
            </a>
          </div>
        </div>
      </div>

      <div className={styles.media}>
        <Image
          src={heroImage}
          alt="Mano con guante sosteniendo un balón de futbol americano frente a la palabra Statly"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 960px) 100vw, 50vw"
          className={styles.image}
        />

        <div className={styles.scoreCard}>
          <div className={styles.scoreMeta}>
            <span>Liga Mayor 2026</span>
            <span className={styles.final}>Final</span>
          </div>
          <div className={styles.scoreRow}>
            <TeamBadge team={home} size={36} />
            <span className={styles.teamName}>{home.name}</span>
            <span className={styles.score}>24</span>
          </div>
          <div className={`${styles.scoreRow} ${styles.loser}`}>
            <TeamBadge team={away} size={36} />
            <span className={styles.teamName}>{away.name}</span>
            <span className={styles.score}>6</span>
          </div>
        </div>

        <div className={styles.playerCard}>
          <span className={styles.jersey}>#3</span>
          <div className={styles.playerInfo}>
            <span className={styles.playerName}>Leonardo Garza</span>
            <span className={styles.playerMeta}>QB · Pumas CU</span>
          </div>
          <div className={styles.playerStat}>
            <span className={styles.statValue}>67</span>
            <span className={styles.playerMeta}>yds · 1er cuarto</span>
          </div>
        </div>
      </div>
    </section>
  );
}
