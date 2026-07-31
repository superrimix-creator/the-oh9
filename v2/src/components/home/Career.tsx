import styles from "./Career.module.css";
import { SectionTitle } from "@/components/layout/SectionTitle";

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
  {
    years: "2022 — PRESENT",
    club: "REPUBLIC OF KOREA",
    place: "NATIONAL TEAM · KOREA",
    national: true,
  },
];

function KoreaFlag() {
  return (
    <svg
      className={styles.flag}
      viewBox="0 0 36 24"
      role="img"
      aria-label="대한민국 국기"
    >
      <rect width="36" height="24" fill="#fff" />
      <path d="M18 7a5 5 0 0 1 0 10a2.5 2.5 0 0 0 0-5a2.5 2.5 0 0 1 0-5Z" fill="#0047a0" />
      <path d="M18 7a5 5 0 0 0 0 10a2.5 2.5 0 0 1 0-5a2.5 2.5 0 0 0 0-5Z" fill="#cd2e3a" />
      <g stroke="#111" strokeWidth="1.15">
        <path d="m7 5 4-2M7.8 6.6l4-2M9 8.3l4-2" />
        <path d="m25 17 4-2M24 15.3l1.7-.85m.8-.4 1.7-.85M23.2 13.6l4-2" />
        <path d="m25 7-1.7-.85m-.8-.4-1.7-.85M26 5.3l-4-2M27 3.6l-1.7-.85m-.8-.4-1.7-.85" />
        <path d="m9 17-1.7-.85m-.8-.4-1.7-.85M10 15.3l-4-2M11 13.6l-1.7-.85m-.8-.4-1.7-.85" />
      </g>
      <rect x=".5" y=".5" width="35" height="23" fill="none" stroke="#d5d5d5" />
    </svg>
  );
}

export function Career() {
  return (
    <section
      className={styles.career}
      id="career"
      aria-labelledby="career-title"
    >
      <div className={styles.intro}>
        <SectionTitle className={styles.label} number="03" muted>
          CAREER
        </SectionTitle>
        <div className={styles.titleBlock}>
          <h2 id="career-title">CAREER</h2>
        </div>
      </div>

      <ol className={styles.timeline}>
        {career.map((entry) => (
          <li
            className={entry.current ? styles.current : undefined}
            key={`${entry.years}-${entry.club}`}
          >
            <span className={styles.years}>{entry.years}</span>
            <span className={styles.club}>
              {entry.club}
              {entry.national ? <KoreaFlag /> : null}
            </span>
            <span className={styles.place}>{entry.place}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
