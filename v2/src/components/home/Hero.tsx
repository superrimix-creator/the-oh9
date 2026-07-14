import Image from "next/image";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <Image
        className={styles.image}
        src="/images/hero-oh-hyeongyu.jpg"
        alt="경기장에서 등번호 9번 유니폼을 입고 관중을 향해 두 팔을 든 오현규 선수"
        fill
        priority
        sizes="100vw"
      />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.content}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>PROFESSIONAL FOOTBALLER · FORWARD</p>
          <h1 id="hero-title">
            <span>OH</span>
            <span>HYEONGYU</span>
          </h1>
        </div>

        <div className={styles.meta} aria-label="선수 정보">
          <span>BEŞIKTAŞ JK</span>
          <span>NO. 9</span>
          <a href="#about">DISCOVER ↓</a>
        </div>
      </div>
    </section>
  );
}

