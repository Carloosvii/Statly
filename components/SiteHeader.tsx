"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "./Icons";
import { Logo } from "./Logo";
import ui from "./ui.module.css";
import styles from "./SiteHeader.module.css";

const NAV = [
  { href: "#equipos", label: "Equipos" },
  { href: "#estadisticas", label: "Estadísticas" },
  { href: "#picks", label: "Picks" },
];

export function SiteHeader() {
  // Transparente sobre la portada; sólido en cuanto el usuario baja.
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={styles.header} data-solid={solid}>
      <div className={`${ui.container} ${styles.inner}`}>
        <Logo />
        <nav aria-label="Principal" className={styles.nav}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#picks" className={styles.cta}>
          Haz tus picks
          <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
