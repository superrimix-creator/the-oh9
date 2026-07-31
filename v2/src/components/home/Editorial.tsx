import Image from "next/image";
import { editorialImages } from "@/data/editorial";
import type { EditorialImage } from "@/types/content";
import styles from "./Editorial.module.css";

type EditorialProps = {
  images?: EditorialImage[];
};

function Figure({
  image,
  className,
  priority = false,
}: {
  image: EditorialImage;
  className: string;
  priority?: boolean;
}) {
  return (
    <figure className={`${styles.figure} ${className}`}>
      <div className={styles.imageFrame}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 70vw, 88vw"
          priority={priority}
        />
      </div>
      <figcaption>
        <span>{image.club}</span>
        <span>{image.competition}</span>
        <span>{image.year}</span>
      </figcaption>
    </figure>
  );
}

export function Editorial({ images = editorialImages }: EditorialProps) {
  const [lead, portrait, action, detail, closing] = images;

  if (!lead || !portrait || !action || !detail || !closing) {
    return null;
  }

  return (
    <section
      className={styles.editorial}
      id="gallery"
      aria-labelledby="editorial-title"
    >
      <header className={styles.header}>
        <p className={styles.label}>
          <span>04</span>
          EDITORIAL
        </p>
        <div className={styles.heading}>
          <h2 id="editorial-title">
            THE GAME,
            <br />
            IN FRAME.
          </h2>
          <p>
            A visual record of movement, concentration and the moments that
            exist beyond the scoreline.
          </p>
        </div>
      </header>

      <div className={styles.layout}>
        <Figure image={lead} className={styles.lead} priority />
        <Figure image={portrait} className={styles.portrait} />
        <Figure image={action} className={styles.action} />
        <Figure image={detail} className={styles.detail} />
        <Figure image={closing} className={styles.closing} />
      </div>
    </section>
  );
}

