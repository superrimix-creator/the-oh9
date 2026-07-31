import type { MediaItem } from "@/types/content";

export const mediaItems: MediaItem[] = [
  {
    thumbnail: {
      src: "/images/editorial/besiktas-match.jpg",
      alt: "베식타스 경기에서 드리블하는 오현규",
      width: 1161,
      height: 854,
    },
    title: "Beşiktaş Official",
    link: "https://www.youtube.com/watch?v=IGhDGHMPq7s",
    type: "YouTube",
    featured: true,
  },
  {
    thumbnail: {
      src: "/images/editorial/besiktas-portrait.jpg",
      alt: "경기 전 준비 중인 오현규",
      width: 853,
      height: 1102,
    },
    title: "JTBC Interview",
    link: "https://www.youtube.com/watch?v=Fme-REiY33s",
    type: "Interview",
    featured: false,
  },
  {
    thumbnail: {
      src: "/images/editorial/besiktas-celebration.jpg",
      alt: "관중을 향해 두 팔을 든 오현규",
      width: 1049,
      height: 700,
    },
    title: "Training Day",
    link: "https://www.youtube.com/watch?v=7d8vYeoUsqE",
    type: "YouTube",
    featured: false,
  },
  {
    thumbnail: {
      src: "/images/editorial/match-moment.jpg",
      alt: "베식타스 경기 장면",
      width: 1397,
      height: 931,
    },
    title: "National Team",
    link: "https://www.youtube.com/watch?v=dOugMB2gqgk",
    type: "TV",
    featured: false,
  },
];
