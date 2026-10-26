"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import ballImage from "@/public/images/hero_ball.webp";
import fieldImage from "@/public/images/homepage_3.jpg";
import { ArrowUpRight } from "./Icons";
import ui from "./ui.module.css";
import styles from "./Hero.module.css";

/** Tiempo que se queda cada imagen antes de intercambiarse con la tarjeta. */
const SLIDE_MS = 3 * 60 * 1000;

type Slide = {
  image: StaticImageData;
  alt: string;
  /** "cutout": recorte sin fondo sobre el degradado; "cover": llena toda la portada. */
  fit: "cutout" | "cover";
};

const SLIDES: Slide[] = [
  {
    image: ballImage,
    alt: "Mano con guante sosteniendo un balón de futbol americano frente a la palabra Statly",
    fit: "cutout",
  },
  {
    image: fieldImage,
    alt: "Ilustración de una jugada vista desde arriba en un campo azul",
    fit: "cover",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Sin rotación automática para quien pidió menos movimiento en su sistema.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, []);

  const preview = (active + 1) % SLIDES.length;

  return (
    <section id="inicio" className={styles.hero}>
      {SLIDES.map((slide, i) => (
        <div
          key={slide.alt}
          className={`${styles.slide} ${i === active ? styles.visible : ""}`}
          aria-hidden={i !== active}
        >
          <div className={slide.fit === "cutout" ? styles.cutout : styles.cover}>
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={90}
              sizes={slide.fit === "cutout" ? "(max-width: 640px) 100vw, 900px" : "100vw"}
              className={styles.image}
            />
          </div>
        </div>
      ))}
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`${ui.container} ${styles.content}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Liga Mayor ONEFA · Temporada 2026</p>
          <h1 className={styles.title}>Estadísticas y picks de los 14 Grandes</h1>
          <p className={styles.lead}>
            Cada jugador, cada partido, jugada por jugada. Sigue a tu equipo y demuestra quién sabe más de la Liga
            Mayor.
          </p>
          <a href="#estadisticas" className={styles.cta}>
            Explorar estadísticas
            <span className={styles.ctaIcon}>
              <ArrowUpRight />
            </span>
          </a>
        </div>

        <a href="#picks" className={styles.card}>
          {SLIDES.map((slide, i) => (
            <Image
              key={slide.alt}
              src={slide.image}
              alt=""
              fill
              quality={90}
              sizes="340px"
              className={`${styles.cardImage} ${slide.fit === "cutout" ? styles.cardCutout : ""} ${
                i === preview ? styles.visible : ""
              }`}
            />
          ))}
          <span className={styles.cardTag}>
            Semana 8 · Haz tus picks
            <ArrowUpRight size={14} />
          </span>
        </a>
      </div>
    </section>
  );
}
