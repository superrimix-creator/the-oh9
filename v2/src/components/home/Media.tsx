import Image from "next/image";
import { mediaItems as defaultMediaItems } from "@/data/media";
import type { MediaItem } from "@/types/content";
import styles from "./Media.module.css";

type MediaProps = {
  items?: MediaItem[];
};

export function Media({ items = defaultMediaItems }: MediaProps) {
  return (
    <section className={styles.media} id="media" aria-labelledby="media-title">
      <header className={styles.header}>
        <p className={styles.label}>
          <span>05</span>
          SELECTED MEDIA
        </p>
        <h2 id="media-title">MEDIA</h2>
      </header>

      <div className={styles.grid}>
        {items.map((item) => (
          <a
            className={styles.card}
            href={item.link}
            key={`${item.type}-${item.title}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.thumbnail}>
              <Image
                src={item.thumbnail.src}
                alt={item.thumbnail.alt}
                width={item.thumbnail.width}
                height={item.thumbnail.height}
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
              />
              <span>{item.type}</span>
            </div>
            <div className={styles.copy}>
              <h3>{item.title}</h3>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

