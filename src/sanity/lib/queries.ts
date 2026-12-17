import {defineQuery} from 'next-sanity'

export const homepagePhotosQuery = defineQuery(`
  *[
    _type == "photoGallery" &&
    defined(photos) &&
    count(photos) > 0
  ]
  | order(_updatedAt desc)[0]
  .photos[]{
    "id": coalesce(_key, image.asset->_id),
    "src": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    category,
    club,
    competition,
    year,
    featured,
    publishedAt,
    "alt": coalesce(club, "") + " " + coalesce(competition, "") + " 사진"
  }
`)

export const homeMediaQuery = defineQuery(`
  *[_type == "media"]
  | order(featured desc, publishedAt desc){
    "id": _id,
    title,
    source,
    type,
    url,
    featured,
    publishedAt,
    "thumbnailUrl": thumbnail.asset->url
  }
`)

export const careerQuery = defineQuery(`
  *[
    _type == "career" &&
    defined(items) &&
    count(items) > 0
  ]
  | order(_updatedAt desc)[0]
  .items[]{
    "id": coalesce(_key, club),
    years,
    club,
    place,
    current,
    national
  }
`)