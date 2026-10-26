import styles from "./Logo.module.css";

export function Logo({ size = 26 }: { size?: number }) {
  return (
    <a href="#inicio" className={styles.logo} style={{ fontSize: size }} aria-label="Statly, inicio">
      statly<span className={styles.dot}>.</span>
    </a>
  );
}
