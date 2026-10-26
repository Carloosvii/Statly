import { Logo } from "./Logo";
import ui from "./ui.module.css";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={`${ui.container} ${styles.footer}`}>
      <Logo size={20} />
      <p className={styles.legal}>
        Sitio independiente, no afiliado a la ONEFA ni a las instituciones participantes. Estadísticas no oficiales,
        capturadas de transmisiones públicas.
      </p>
    </footer>
  );
}
