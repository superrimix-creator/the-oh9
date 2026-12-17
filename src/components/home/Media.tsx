import { homeMediaItems } from "@/data/media";
import { getHomeMedia } from "@/sanity/lib/media";
import type { MediaItem } from "@/types/content";
import { MediaCarousel } from "./MediaCarousel";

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
      className="pad"
      id="media"
      aria-labelledby="media-title"
    >
      <div className="meta">03　 /　 PRESS</div>

      <MediaCarousel items={visibleItems} />
    </section>
  );
}
