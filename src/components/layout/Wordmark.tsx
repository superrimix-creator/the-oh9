import styles from "./Wordmark.module.css";

type WordmarkProps = {
  light?: boolean;
};

export function Wordmark({ light = false }: WordmarkProps) {
  return (
    <span
      className={`${styles.wordmark} ${light ? styles.light : ""}`}
      aria-label="THE OH9"
    >
      <span className={styles.the}>THE</span>
      <span className={styles.oh9}>OH9</span>
    </span>
  );
}

