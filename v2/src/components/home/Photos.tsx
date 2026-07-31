import Link from "next/link";
import { homepagePhotos } from "@/data/photos";
import type { Photo } from "@/types/content";
import { PhotosCarousel } from "./PhotosCarousel";
import { SectionTitle } from "@/components/layout/SectionTitle";
import styles from "./Photos.module.css";

type PhotosProps = {
  photos?: Photo[];
};

export function Photos({ photos = homepagePhotos }: PhotosProps) {
  const visiblePhotos = photos.slice(0, 8);
  if (!visiblePhotos.length) return null;

  return (
    <section className={styles.photos} id="photos" aria-labelledby="photos-title">
      <header className={styles.header}>
        <SectionTitle className={styles.label} number="04">
          SELECTED PHOTOS
        </SectionTitle>
        <h2 id="photos-title">PHOTOS</h2>
        <p className={styles.intro}>
          Selected frames from the latest chapter. The full archive is
          available by team, context and season.
        </p>
      </header>

      <PhotosCarousel photos={visiblePhotos} />

      <Link className={styles.viewAll} href="/photos">
        VIEW ALL PHOTOS
        <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
