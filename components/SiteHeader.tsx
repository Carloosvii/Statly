"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "./Icons";
import { Logo } from "./Logo";
import ui from "./ui.module.css";
import styles from "./SiteHeader.module.css";

const NAV = [
  { href: "/#equipos", label: "Equipos" },
  { href: "/#estadisticas", label: "Estadísticas" },
  { href: "/picks", label: "Picks" },
];

export function SiteHeader() {
  const isHome = usePathname() === "/";
  // En el inicio va transparente sobre la portada y se vuelve sólido al bajar.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={styles.header} data-solid={!isHome || scrolled}>
      <div className={`${ui.container} ${styles.inner}`}>
        <Logo />
        <nav aria-label="Principal" className={styles.nav}>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/picks" className={styles.cta}>
          Haz tus picks
          <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
