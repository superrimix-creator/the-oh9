import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.wordmark} aria-label="THE OH9">
        <span>THE</span>
        <strong>OH9</strong>
      </div>
      <p>Official website renewal in progress.</p>
    </main>
  );
}

