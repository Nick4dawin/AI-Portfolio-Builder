import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'

/**
 * Sanity Client Configuration
 * 
 * Used for fetching data from Sanity CMS
 */
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN,
})

/**
 * Image URL Builder
 * 
 * Helper to generate optimized image URLs from Sanity
 */
const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

/**
 * Fetch user's portfolio data
 */
export async function getUserPortfolio(username: string) {
  const query = `{
    "user": *[_type == "portfolioUser" && username.current == $username][0],
    "profile": *[_type == "profile" && user->username.current == $username][0]{
      ...,
      fullName,
      selectedTemplate,
      "user": user->{
        displayName,
        username,
        email
      },
      avatar{
        asset->{
          _id,
          url
        }
      }
    },
    "education": *[_type == "education" && user->username.current == $username] | order(startDate desc){
      ...,
      logo{
        asset->{
          _id,
          url
        }
      }
    },
    "experience": *[_type == "experience" && user->username.current == $username] | order(startDate desc){
      ...,
      companyLogo{
        asset->{
          _id,
          url
        }
      }
    },
    "projects": *[_type == "project" && user->username.current == $username] | order(startDate desc){
      ...,
      featuredImage{
        asset->{
          _id,
          url
        }
      }
    },
    "posts": *[_type == "post" && user->username.current == $username] | order(publishedAt desc){
      ...,
      featuredImage{
        asset->{
          _id,
          url
        }
      }
    },
    "skills": *[_type == "skill" && user->username.current == $username]{
      ...
    }
  }`

  return await sanityClient.fetch(query, { username })
}

/**
 * Get all usernames for static generation
 */
export async function getAllUsernames() {
  const query = `*[_type == "portfolioUser"].username.current`
  return await sanityClient.fetch(query)
}
export async function getUserByClerkId(clerkId: string) {
  const query = `*[_type == "portfolioUser" && clerkUserId == $clerkId][0]{
    ...,
    username
  }`
  return await sanityClient.fetch(query, { clerkId })
}
