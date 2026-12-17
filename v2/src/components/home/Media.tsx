import { homeMediaItems } from "@/data/media";
import { getHomeMedia } from "@/sanity/lib/media";
import type { MediaItem } from "@/types/content";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { MediaCarousel } from "./MediaCarousel";
import styles from "./Media.module.css";

type MediaProps = {
  items?: MediaItem[];
};

export async function Media({ items }: MediaProps) {
  const sanityItems = items ?? (await getHomeMedia());

  const visibleItems =
    sanityItems.length > 0 ? sanityItems : homeMediaItems;

  if (!visibleItems.length) return null;

  return (
    <section
      className={styles.media + ' pad'}
      id="media"
      aria-labelledby="media-title"
    >
      <header className={styles.header}>
        <SectionTitle className={styles.label} number="03" muted>
          PRESS
        </SectionTitle>

        <h2 id="media-title">MEDIA</h2>
      </header>

      <MediaCarousel items={visibleItems} />
    </section>
  );
}
