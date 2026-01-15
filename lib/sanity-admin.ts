import { createClient } from '@sanity/client'

if (!process.env.SANITY_API_TOKEN) {
    throw new Error('Missing SANITY_API_TOKEN environment variable')
}

export const adminClient = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: '2024-01-01',
    useCdn: false, // Always use fresh data for admin operations
    token: process.env.SANITY_API_TOKEN,
})

export async function createSanityUser(user: {
    clerkUserId: string
    email: string
    username: string
    displayName: string
    imageUrl?: string
}) {
    const { clerkUserId, email, username, displayName, imageUrl } = user

    // Check if user already exists
    const existingUser = await adminClient.fetch(
        `*[_type == "portfolioUser" && clerkUserId == $clerkUserId][0]`,
        { clerkUserId }
    )

    if (existingUser) {
        return existingUser
    }

    // Create new user document
    const userDoc = {
        _type: 'portfolioUser',
        clerkUserId,
        email,
        username: {
            _type: 'slug',
            current: username,
        },
        displayName,
        imageUrl,
        createdAt: new Date().toISOString(),
    }

    return await adminClient.create(userDoc)
}
