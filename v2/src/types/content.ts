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

export type MediaType = "YOUTUBE" | "INTERVIEW" | "ARTICLE" | "DOCUMENTARY";

export type MediaItem = {
  thumbnail: Pick<Photo, "src" | "alt" | "width" | "height">;
  title: string;
  link: string;
  type: MediaType;
};
