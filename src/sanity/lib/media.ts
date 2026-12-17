import {HOME_MEDIA_LIMIT, homeMediaItems} from '@/data/media'
import type {MediaItem, MediaType} from '@/types/content'

import {client} from './client'
import {homeMediaQuery} from './queries'

type SanityMediaItem = {
  id?: string
  title?: string
  source?: string
  type?: MediaType
  url?: string
  featured?: boolean
  publishedAt?: string
  thumbnailUrl?: string
}

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url)
    const hostname = parsedUrl.hostname.replace('www.', '')

    if (hostname === 'youtu.be') {
      return parsedUrl.pathname.split('/').filter(Boolean)[0] ?? null
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com'
    ) {
      if (parsedUrl.pathname === '/watch') {
        return parsedUrl.searchParams.get('v')
      }

      const parts = parsedUrl.pathname.split('/').filter(Boolean)

      if (
        parts[0] === 'shorts' ||
        parts[0] === 'embed' ||
        parts[0] === 'live'
      ) {
        return parts[1] ?? null
      }
    }

    return null
  } catch {
    return null
  }
}

function getThumbnail(item: SanityMediaItem): string | null {
  if (item.type === 'YouTube' && item.url) {
    const videoId = getYouTubeVideoId(item.url)

    return videoId
      ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
      : null
  }

  if (item.type === 'Article') {
    return item.thumbnailUrl ?? null
  }

  return null
}

export async function getHomeMedia(): Promise<MediaItem[]> {
  try {
    const data = await client.fetch<SanityMediaItem[]>(
      homeMediaQuery,
      {},
      {
        next: {
          revalidate: 300,
          tags: ['media'],
        },
      },
    )

    const items = data
      .map((item): MediaItem | null => {
        const thumbnail = getThumbnail(item)

        if (
          !item.id ||
          !item.title ||
          !item.source ||
          !item.type ||
          !item.url ||
          !item.publishedAt ||
          !thumbnail
        ) {
          return null
        }

        return {
          id: item.id,
          title: item.title,
          source: item.source,
          type: item.type,
          url: item.url,
          thumbnail,
          featured: item.featured ?? false,
          publishedAt: item.publishedAt,
        }
      })
      .filter((item): item is MediaItem => item !== null)
      .slice(0, HOME_MEDIA_LIMIT)

    return items.length ? items : homeMediaItems
  } catch (error) {
    console.error('Failed to fetch media from Sanity:', error)
    return homeMediaItems
  }
}