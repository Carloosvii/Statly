import Image from "next/image";
import playerImage from "@/public/images/cta_player.webp";
import { ArrowUpRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <section className={styles.band}>
      <div className={styles.photo}>
        <Image
          src={playerImage}
          alt="Jugador de futbol americano sosteniendo el balón con la mano enguantada"
          fill
          quality={90}
          sizes="(max-width: 760px) 100vw, 640px"
          className={styles.image}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`${ui.container} ${styles.content}`}>
        <h2 className={styles.title}>
          La Liga Mayor,
          <span>en números.</span>
        </h2>
        <p className={styles.lead}>Sigue a tu equipo, presume tus picks y comparte las estadísticas de tu temporada.</p>
        <a href="#picks" className={styles.cta}>
          Empieza gratis
          <span className={styles.ctaIcon}>
            <ArrowUpRight />
          </span>
        </a>
      </div>
    </section>
  );
}
