import type { Story } from "@/types/content";

export const stories: Story[] = [
  {
    id: "first-night-in-istanbul",
    type: "MATCH",
    publishedAt: "2026.07.24",
    title: "A FIRST NIGHT IN ISTANBUL",
    summary:
      "A new chapter begins under the lights, in front of a new home crowd.",
    image: {
      src: "/images/editorial/besiktas-match.jpg",
      alt: "이스탄불 홈 경기에서 드리블하는 오현규",
      width: 1161,
      height: 854,
    },
  },
  {
    id: "inside-matchday",
    type: "VIDEO",
    publishedAt: "2026.07.18",
    title: "INSIDE MATCHDAY",
    summary: "From arrival to the final whistle — a quiet study of preparation.",
    image: {
      src: "/images/editorial/besiktas-portrait.jpg",
      alt: "경기 전 준비 중인 오현규",
      width: 853,
      height: 1102,
    },
  },
  {
    id: "built-for-the-next-step",
    type: "INTERVIEW",
    publishedAt: "2026.07.08",
    title: "BUILT FOR THE NEXT STEP",
    summary: "Oh Hyeongyu on responsibility, focus and the work still ahead.",
    image: {
      src: "/images/editorial/besiktas-celebration.jpg",
      alt: "관중을 향해 두 팔을 든 오현규",
      width: 1049,
      height: 700,
    },
  },
  {
    id: "theoh9-announcement",
    type: "ANNOUNCEMENT",
    publishedAt: "2026.07.01",
    title: "THE OH9 — A NEW CHAPTER",
    summary:
      "Introducing the independent management platform built around one player.",
    image: {
      src: "/images/editorial/match-moment.jpg",
      alt: "베식타스 경기 장면",
      width: 1397,
      height: 931,
    },
  },
];

