import type { MediaItem } from "@/types/content";

export const HOME_MEDIA_LIMIT = 8;

export const mediaItems: MediaItem[] = [
  {
    id: "media-01",
    title: "Beşiktaş Official",
    source: "Beşiktaş",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=IGhDGHMPq7s",
    thumbnail: "https://img.youtube.com/vi/IGhDGHMPq7s/maxresdefault.jpg",
    featured: true,
    publishedAt: "2026-08-01",
  },
  {
    id: "media-02",
    title: "JTBC Interview",
    source: "THE OH9",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=Fme-REiY33s",
    thumbnail: "https://img.youtube.com/vi/Fme-REiY33s/maxresdefault.jpg",
    featured: false,
    publishedAt: "2026-07-20",
  },
  {
    id: "media-03",
    title: "Training Day",
    source: "THE OH9",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=7d8vYeoUsqE",
    thumbnail: "https://img.youtube.com/vi/7d8vYeoUsqE/maxresdefault.jpg",
    featured: false,
    publishedAt: "2026-07-11"
  },
];

export const homeMediaItems = mediaItems
  .toSorted((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;

    return b.publishedAt.localeCompare(a.publishedAt);
  })
  .slice(0, HOME_MEDIA_LIMIT);