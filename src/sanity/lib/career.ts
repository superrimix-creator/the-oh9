import {client} from './client'
import {careerQuery} from './queries'

export type CareerItem = {
  id: string
  years: string
  club: string
  place?: string
  current?: boolean
  national?: boolean
}

export async function getCareer(): Promise<CareerItem[]> {
  try {
    const items = await client.fetch<CareerItem[] | null>(
      careerQuery,
      {},
      {
        next: {
          revalidate: 300,
          tags: ['career'],
        },
      },
    )

    if (!items?.length) {
      return []
    }

    return items.filter(
      (item): item is CareerItem =>
        Boolean(item.id && item.years && item.club),
    )
  } catch (error) {
    console.error('Failed to fetch career from Sanity:', error)
    return []
  }
}