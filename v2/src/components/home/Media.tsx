import { homeMediaItems } from "@/data/media";
import type { MediaItem } from "@/types/content";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { MediaCarousel } from "./MediaCarousel";
import styles from "./Media.module.css";

type MediaProps = {
  items?: MediaItem[];
};

export function Media({ items = homeMediaItems }: MediaProps) {
  if (!items.length) return null;

  return (
    <section className={styles.media} id="media" aria-labelledby="media-title">
      <header className={styles.header}>
        <SectionTitle className={styles.label} number="05" muted>
          SELECTED MEDIA
        </SectionTitle>
        <h2 id="media-title">MEDIA</h2>
      </header>
      <MediaCarousel items={items} />
    </section>
  );
}
