import styles from "./Career.module.css";

const career = [
  {
    years: "2026 — PRESENT",
    club: "BEŞIKTAŞ JK",
    place: "ISTANBUL · TÜRKIYE",
    current: true,
  },
  {
    years: "2024 — 2026",
    club: "KRC GENK",
    place: "GENK · BELGIUM",
  },
  {
    years: "2023 — 2024",
    club: "CELTIC FC",
    place: "GLASGOW · SCOTLAND",
  },
  {
    years: "2020 — 2021",
    club: "SANGJU · GIMCHEON SANGMU",
    place: "MILITARY SERVICE · KOREA",
  },
  {
    years: "2019 — 2022",
    club: "SUWON SAMSUNG BLUEWINGS",
    place: "SUWON · KOREA",
  },
];

export function Career() {
  return (
    <section
      className={styles.career}
      id="career"
      aria-labelledby="career-title"
    >
      <div className={styles.intro}>
        <p className={styles.label}>
          <span>03</span>
          CAREER
        </p>
        <div className={styles.titleBlock}>
          <h2 id="career-title">A CAREER IN CONTINUOUS MOTION.</h2>
          <p>
            From Suwon to Europe, each chapter marks a deliberate step forward.
          </p>
        </div>
      </div>

      <ol className={styles.timeline}>
        {career.map((entry) => (
          <li
            className={entry.current ? styles.current : undefined}
            key={`${entry.years}-${entry.club}`}
          >
            <span className={styles.years}>{entry.years}</span>
            <span className={styles.club}>{entry.club}</span>
            <span className={styles.place}>{entry.place}</span>
          </li>
        ))}
      </ol>

      <div className={styles.international}>
        <span>INTERNATIONAL</span>
        <strong>REPUBLIC OF KOREA</strong>
        <span>2022 — PRESENT</span>
      </div>
    </section>
  );
}

