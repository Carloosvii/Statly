import Link from "next/link";
import styles from "./Logo.module.css";

export function Logo({ size }: { size?: number }) {
  return (
    <Link href="/" className={styles.logo} style={size ? { fontSize: size } : undefined} aria-label="Statly, inicio">
      statly<span className={styles.dot}>.</span>
    </Link>
  );
}
