import Image from "next/image";
import { mediaItems as defaultMediaItems } from "@/data/media";
import type { MediaItem } from "@/types/content";
import { SectionTitle } from "@/components/layout/SectionTitle";
import styles from "./Media.module.css";

type MediaProps = {
  items?: MediaItem[];
};

export function Media({ items = defaultMediaItems }: MediaProps) {
  const featured = items.find((item) => item.featured) ?? items[0];
  const latest = items.filter((item) => item !== featured).slice(0, 3);

  if (!featured) return null;

  return (
    <section className={styles.media} id="media" aria-labelledby="media-title">
      <header className={styles.header}>
        <SectionTitle className={styles.label} number="05" muted>
          SELECTED MEDIA
        </SectionTitle>
        <h2 id="media-title">MEDIA</h2>
      </header>

      <a
        className={styles.featured}
        href={featured.link}
        target="_blank"
        rel="noreferrer"
      >
        <div className={styles.featuredThumbnail}>
          <Image
            src={featured.thumbnail.src}
            alt={featured.thumbnail.alt}
            width={featured.thumbnail.width}
            height={featured.thumbnail.height}
            sizes="(max-width: 767px) 100vw, 82vw"
          />
        </div>
        <div className={styles.featuredCopy}>
          <p>{featured.type}</p>
          <h3>{featured.title}</h3>
          <span aria-hidden="true">↗</span>
        </div>
      </a>

      <div className={styles.latestHeader}>
        <p>LATEST</p>
        <span>SELECTED</span>
      </div>

      <div className={styles.latest}>
        {latest.map((item) => (
          <a
            className={styles.latestCard}
            href={item.link}
            key={`${item.type}-${item.title}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.latestThumbnail}>
              <Image
                src={item.thumbnail.src}
                alt={item.thumbnail.alt}
                width={item.thumbnail.width}
                height={item.thumbnail.height}
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
              />
            </div>
            <div className={styles.latestCopy}>
              <h3>{item.title}</h3>
              <div>
                <p>{item.type}</p>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
