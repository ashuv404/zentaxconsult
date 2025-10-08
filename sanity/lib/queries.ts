import { client } from './client'

export async function getPosts(limit: number = 3) {
  return await client.fetch(
    `*[_type == "post"] | order(publishedAt desc)[0...$limit] {
      _id,
      title,
      excerpt,
      slug,
      publishedAt,
      mainImage {
        asset->{
          url
        },
        alt
      },
      author->{name, image}
    }`,
    { limit }
  )
}
