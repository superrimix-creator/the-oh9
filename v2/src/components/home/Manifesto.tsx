import styles from "./Manifesto.module.css";

export function Manifesto() {
  return (
    <section className={styles.manifesto} aria-labelledby="manifesto-title">
      <div className={styles.heading}>
        <p>
          <span>02</span>
          MANIFESTO
        </p>
        <span>THE OH9 · MANAGEMENT</span>
      </div>

      <div className={styles.statement}>
        <h2 id="manifesto-title">
          ONE PLAYER.
          <br />
          CONSIDERED IN FULL.
        </h2>
        <div className={styles.note}>
          <p>
            The work is singular: to consider the whole career — performance,
            identity and every decision around it.
          </p>
          <span>FOCUS IS THE STANDARD.</span>
        </div>
      </div>
    </section>
  );
}

