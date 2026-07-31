import type { Photo } from "@/types/content";

export const photos: Photo[] = [
  {
    id: "besiktas-celebration",
    src: "/images/editorial/besiktas-celebration.jpg",
    alt: "베식타스 홈 경기에서 관중을 향해 두 팔을 들어 올린 오현규",
    width: 1049,
    height: 700,
    category: "CLUB",
    club: "BEŞIKTAŞ JK",
    competition: "SÜPER LIG",
    year: "2026",
    featured: true,
    publishedAt: "2026-07-26",
  },
  {
    id: "besiktas-portrait",
    src: "/images/editorial/besiktas-portrait.jpg",
    alt: "경기 전 터널에서 집중하고 있는 오현규",
    width: 853,
    height: 1102,
    category: "TRAINING",
    club: "BEŞIKTAŞ JK",
    competition: "MATCH PREPARATION",
    year: "2026",
    publishedAt: "2026-07-24",
  },
  {
    id: "besiktas-match",
    src: "/images/editorial/besiktas-match.jpg",
    alt: "베식타스 경기에서 공을 몰고 전진하는 오현규",
    width: 1161,
    height: 854,
    category: "CLUB",
    club: "BEŞIKTAŞ JK",
    competition: "SÜPER LIG",
    year: "2026",
    publishedAt: "2026-07-22",
  },
  {
    id: "match-detail",
    src: "/images/editorial/match-detail.jpg",
    alt: "경기 중 플레이에 집중하는 오현규",
    width: 1500,
    height: 1001,
    category: "CLUB",
    club: "BEŞIKTAŞ JK",
    competition: "SÜPER LIG",
    year: "2026",
    publishedAt: "2026-07-20",
  },
  {
    id: "match-moment",
    src: "/images/editorial/match-moment.jpg",
    alt: "베식타스 유니폼을 입고 경기에 나선 오현규",
    width: 1397,
    height: 931,
    category: "CLUB",
    club: "BEŞIKTAŞ JK",
    competition: "SÜPER LIG",
    year: "2026",
    publishedAt: "2026-07-18",
  },
  {
    id: "besiktas-home-support",
    src: "/images/editorial/besiktas-celebration.jpg",
    alt: "홈 관중과 경기의 순간을 나누는 오현규",
    width: 1049,
    height: 700,
    category: "CLUB",
    club: "BEŞIKTAŞ JK",
    competition: "HOME MATCH",
    year: "2026",
    publishedAt: "2026-07-16",
  },
];

export const homepagePhotos = photos
  .toSorted((a, b) => {
    if (a.featured) return -1;
    if (b.featured) return 1;
    return b.publishedAt.localeCompare(a.publishedAt);
  })
  .slice(0, 6);

