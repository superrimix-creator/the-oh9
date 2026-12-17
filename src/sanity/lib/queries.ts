import {defineQuery} from 'next-sanity'

export const homepagePhotosQuery = defineQuery(`
  *[
    _type == "photoGallery" &&
    _id == "7450baa3-b63e-4dc1-af33-b596e3dc06d4" && coalesce(showOnWebsite,true) == true && defined(photos) &&
    count(photos) > 0
  ]
  | order(_updatedAt desc)[0]
  .photos[]{
    "id": coalesce(_key, image.asset->_id),
    "src": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    "category": select(category=="OTHER"=>"LIFESTYLE",category),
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
    _id == "b2af9c28-6acc-44c1-b0d4-9fb32b40d16e" && coalesce(showOnWebsite,true) == true && defined(items) &&
    count(items) > 0
  ]
  | order(_updatedAt desc)[0]
  .items[]{
    "id": coalesce(_key, club),
    years,
    club,
    place,
    current,
    teamKey, "logo":logo.asset->url, "flag":flag.asset->url,
    records[]{season,scope,asOf,apps,minutes,goals,assists}, national
  }
`)