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
    order: 1,
  },
  {
    id: "media-02",
    title: "JTBC Interview",
    source: "THE OH9",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=Fme-REiY33s",
    thumbnail: "https://img.youtube.com/vi/Fme-REiY33s/maxresdefault.jpg",
    featured: false,
    order: 2,
  },
  {
    id: "media-03",
    title: "Training Day",
    source: "THE OH9",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=7d8vYeoUsqE",
    thumbnail: "https://img.youtube.com/vi/7d8vYeoUsqE/maxresdefault.jpg",
    featured: false,
    order: 3,
  },
  {
    id: "media-04",
    title: "National Team",
    source: "THE OH9",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=dOugMB2gqgk",
    thumbnail: "https://img.youtube.com/vi/dOugMB2gqgk/maxresdefault.jpg",
    featured: false,
    order: 4,
  },
];

export const homeMediaItems = mediaItems
  .toSorted((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.order - b.order;
  })
  .slice(0, HOME_MEDIA_LIMIT);
