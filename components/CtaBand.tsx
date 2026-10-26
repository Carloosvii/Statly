import Image from "next/image";
import playerImage from "@/public/images/homepage_2.jpg";
import { ArrowUpRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <section className={`${ui.container} ${styles.wrap}`}>
      <div className={styles.band}>
        <div className={styles.copy}>
          <h2 className={styles.title}>
            La Liga Mayor,
            <span>en números.</span>
          </h2>
          <p className={styles.lead}>
            Sigue a tu equipo, presume tus picks y comparte las estadísticas de tu temporada.
          </p>
          <a href="#picks" className={styles.cta}>
            Empieza gratis
            <ArrowUpRight />
          </a>
        </div>
        <div className={styles.media}>
          <Image
            src={playerImage}
            alt="Jugador de futbol americano sosteniendo el balón con la mano enguantada"
            fill
            placeholder="blur"
            sizes="(max-width: 860px) 100vw, 45vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
