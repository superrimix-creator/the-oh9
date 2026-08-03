import type {Photo} from '@/types/content'

import {client} from './client'
import {homepagePhotosQuery} from './queries'

export async function getHomepagePhotos(): Promise<Photo[]> {
  try {
    const photos = await client.fetch<Photo[] | null>(
      homepagePhotosQuery,
      {},
      {
        next: {
          revalidate: 300,
          tags: ['photos'],
        },
      },
    )

    if (!photos?.length) {
      return []
    }

    return photos
      .filter(
        (photo): photo is Photo =>
          Boolean(
            photo.id &&
              photo.src &&
              photo.width &&
              photo.height &&
              photo.category &&
              photo.club &&
              photo.competition &&
              photo.year &&
              photo.publishedAt,
          ),
      )
      .slice(0, 8)
  } catch (error) {
    console.error('Failed to fetch photos from Sanity:', error)
    return []
  }
}