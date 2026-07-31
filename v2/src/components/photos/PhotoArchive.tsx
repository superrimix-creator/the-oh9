"use client";

import { useMemo, useState } from "react";
import { photoCategories, type Photo, type PhotoCategory } from "@/types/content";
import { PhotoCard } from "./PhotoCard";
import styles from "./PhotoArchive.module.css";

export function PhotoArchive({ photos }: { photos: Photo[] }) {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>("ALL");
  const filteredPhotos = useMemo(
    () =>
      activeCategory === "ALL"
        ? photos
        : photos.filter((photo) => photo.category === activeCategory),
    [activeCategory, photos],
  );

  return (
    <>
      <div className={styles.filters} aria-label="사진 카테고리">
        {photoCategories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={activeCategory === category ? styles.active : undefined}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      {filteredPhotos.length ? (
        <div className={styles.grid}>
          {filteredPhotos.map((photo, index) => (
            <div
              className={index === 0 ? styles.featured : undefined}
              key={photo.id}
            >
              <PhotoCard photo={photo} featured={index === 0} priority={index === 0} />
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>
          No photos have been published in this category yet.
        </p>
      )}
    </>
  );
}

