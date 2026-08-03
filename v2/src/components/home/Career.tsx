import {SectionTitle} from "@/components/layout/SectionTitle";
import {getCareer, type CareerItem} from "@/sanity/lib/career";
import styles from "./Career.module.css";

const fallbackCareer: CareerItem[] = [
  {
    id: "besiktas",
    years: "2026 — PRESENT",
    club: "BEŞIKTAŞ JK",
    place: "ISTANBUL · TÜRKIYE",
    current: true,
  },
  {
    id: "genk",
    years: "2024 — 2026",
    club: "KRC GENK",
    place: "GENK · BELGIUM",
  },
  {
    id: "celtic",
    years: "2023 — 2024",
    club: "CELTIC FC",
    place: "GLASGOW · SCOTLAND",
  },
  {
    id: "sangmu",
    years: "2020 — 2021",
    club: "SANGJU · GIMCHEON SANGMU",
    place: "MILITARY SERVICE · KOREA",
  },
  {
    id: "suwon",
    years: "2019 — 2022",
    club: "SUWON SAMSUNG BLUEWINGS",
    place: "SUWON · KOREA",
  },
  {
    id: "korea",
    years: "2022 — PRESENT",
    club: "REPUBLIC OF KOREA",
    place: "NATIONAL TEAM · KOREA",
    national: true,
  },
];

export async function Career() {
  const sanityCareer = await getCareer();
  const career = sanityCareer.length ? sanityCareer : fallbackCareer;
  const clubCareer = career.filter((entry) => !entry.national);
  const internationalCareer = career.filter((entry) => entry.national);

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

      <div className={styles.careerGroup}>
        <h3 className={styles.groupLabel} id="club-career-title">
          CLUB
        </h3>
        <ol className={styles.timeline} aria-labelledby="club-career-title">
          {clubCareer.map((entry) => (
            <li
              className={entry.current ? styles.current : undefined}
              key={entry.id}
            >
              <span className={styles.years}>{entry.years}</span>
              <span className={styles.club}>{entry.club}</span>
              <span className={styles.place}>{entry.place}</span>
            </li>
          ))}
        </ol>
      </div>

      {internationalCareer.length ? (
        <div
          className={styles.international}
          aria-labelledby="international-career-title"
        >
          <h3 className={styles.groupLabel} id="international-career-title">
            INTERNATIONAL
          </h3>
          <ol
            className={styles.timeline}
            aria-labelledby="international-career-title"
          >
            {internationalCareer.slice(0, 1).map((entry) => (
              <li key={entry.id}>
                <span className={styles.years}>{entry.years}</span>
                <span className={styles.club}>
                  {entry.club} 🇰🇷
                </span>
                <span className={styles.place}>KOREA NATIONAL TEAM</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
