export type EditorialImage = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  club: string;
  competition: string;
  year: string;
};

export type StoryType = "MATCH" | "VIDEO" | "INTERVIEW" | "ANNOUNCEMENT";

export type Story = {
  id: string;
  type: StoryType;
  publishedAt: string;
  title: string;
  summary: string;
  image: Pick<EditorialImage, "src" | "alt" | "width" | "height">;
};

