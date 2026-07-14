import Image from "next/image";
import styles from "./Player.module.css";

export function Player() {
  return (
    <section
      className={styles.player}
      id="athlete"
      aria-labelledby="player-title"
    >
      <div className={styles.heading}>
        <p className={styles.label}>
          <span>02</span>
          THE PLAYER
        </p>
        <p className={styles.chapter}>OFFICIAL PROFILE</p>
      </div>

      <span className={styles.number} aria-hidden="true">
        09
      </span>

      <div className={styles.composition}>
        <figure className={styles.portrait}>
          <Image
            src="/images/player-oh-hyeongyu.jpg"
            alt="경기 전 터널에서 흰색 팀 재킷을 입은 오현규 선수"
            fill
            priority
            sizes="60vw"
            unoptimized
          />
        </figure>

        <div className={styles.profile}>
          <div>
            <p className={styles.kicker}>CENTRE FORWARD · REPUBLIC OF KOREA</p>
            <h2 id="player-title">
              OH
              <br />
              HYEONGYU
            </h2>
          </div>

          <div className={styles.summary}>
            <p>
              Defined by presence, movement and the conviction to keep moving
              forward.
            </p>
            <p className={styles.current}>
              BEŞIKTAŞ JK
              <span>2026 — PRESENT</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
