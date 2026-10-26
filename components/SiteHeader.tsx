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
  return (
    <header className={styles.header}>
      <div className={`${ui.container} ${styles.inner}`}>
        <Logo />
        <nav aria-label="Principal" className={styles.nav}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#picks" className={ui.pillDark}>
          Haz tus picks
          <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
