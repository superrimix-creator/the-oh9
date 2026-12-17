export const photoCategories = [
  "ALL",
  "CLUB",
  "NATIONAL TEAM",
  "LIFESTYLE",
  "TRAINING",
] as const;

export type PhotoCategory = (typeof photoCategories)[number];

export type Photo = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: Exclude<PhotoCategory, "ALL">;
  club: string;
  competition: string;
  year: string;
  featured?: boolean;
  publishedAt: string;
};

export type MediaType =
  | "YouTube"
  | "Interview"
  | "Article"
  | "TV"
  | "Commercial";

export type MediaItem = {
  id: string;
  title: string;
  source: string;
  type: MediaType;
  url: string;
  thumbnail: string;
  featured: boolean;
  publishedAt: string;
};
