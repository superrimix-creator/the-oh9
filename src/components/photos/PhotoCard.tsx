import Image from "next/image";
import type { Photo } from "@/types/content";
import styles from "./PhotoCard.module.css";

type PhotoCardProps = {
  photo: Photo;
  featured?: boolean;
  priority?: boolean;
};

export function PhotoCard({
  photo,
  featured = false,
  priority = false,
}: PhotoCardProps) {
  return (
    <figure className={featured ? styles.featured : styles.card}>
      <div className={styles.imageFrame}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={
            featured
              ? "(max-width: 767px) 100vw, 66vw"
              : "(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
          }
          priority={priority}
        />
      </div>
      <figcaption>
        <span>{photo.club}</span>
        <span>{photo.competition}</span>
        <span>{photo.year}</span>
      </figcaption>
    </figure>
  );
}

