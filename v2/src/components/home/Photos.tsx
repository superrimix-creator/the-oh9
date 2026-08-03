import {homepagePhotos} from '@/data/photos'
import {getHomepagePhotos} from '@/sanity/lib/photos'
import type {Photo} from '@/types/content'

import {SectionTitle} from '@/components/layout/SectionTitle'
import {PhotosCarousel} from './PhotosCarousel'
import styles from './Photos.module.css'

type PhotosProps = {
  photos?: Photo[]
}

export async function Photos({photos}: PhotosProps) {
  const sanityPhotos = photos ?? (await getHomepagePhotos())

  const visiblePhotos = (
    sanityPhotos.length ? sanityPhotos : homepagePhotos
  ).slice(0, 8)

  if (!visiblePhotos.length) return null

  return (
    <section
      className={styles.photos}
      id="photos"
      aria-labelledby="photos-title"
    >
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
    </section>
  )
}