import styles from "./About.module.css";
import { SectionTitle } from "@/components/layout/SectionTitle";

const services = [
  ["01", "PLAYER MANAGEMENT"],
  ["02", "BRAND DIRECTION"],
  ["03", "PARTNERSHIPS & MEDIA"],
];

export function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <SectionTitle className={styles.label} number="01">
        ABOUT THE OH9
      </SectionTitle>

      <div className={styles.statement}>
        <h2 id="about-title">
          ONE PLAYER.
          <br />
          ONE DIRECTION.
          <br />
          BUILT WITH INTENTION.
        </h2>
        <p className={styles.description}>
          THE OH9 is an independent management brand dedicated to the career,
          image and long-term direction of professional footballer Oh Hyeongyu.
          Every decision is made with one player, one vision and one standard in
          mind.
        </p>
        <p className={styles.meta}>ESTABLISHED 2026 · SEOUL / ISTANBUL</p>

        <dl className={styles.services}>
          {services.map(([number, service]) => (
            <div key={number}>
              <dt>{number}</dt>
              <dd>
                <span>{service}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
