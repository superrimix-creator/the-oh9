import Link from "next/link";
import { homepagePhotos } from "@/data/photos";
import type { Photo } from "@/types/content";
import { PhotoCard } from "@/components/photos/PhotoCard";
import styles from "./Photos.module.css";

type PhotosProps = {
  photos?: Photo[];
};

export function Photos({ photos = homepagePhotos }: PhotosProps) {
  const visiblePhotos = photos.slice(0, 8);
  const [featured, ...rest] = visiblePhotos;

  if (!featured) return null;

  return (
    <section className={styles.photos} id="photos" aria-labelledby="photos-title">
      <header className={styles.header}>
        <p className={styles.label}>
          <span>04</span>
          SELECTED PHOTOS
        </p>
        <h2 id="photos-title">PHOTOS</h2>
        <p className={styles.intro}>
          Selected frames from the latest chapter. The full archive is
          available by team, context and season.
        </p>
      </header>

      <div className={styles.grid}>
        <div className={styles.featured}>
          <PhotoCard photo={featured} featured />
        </div>
        {rest.map((photo) => (
          <PhotoCard photo={photo} key={photo.id} />
        ))}
      </div>

      <Link className={styles.viewAll} href="/photos">
        VIEW ALL PHOTOS
        <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}

