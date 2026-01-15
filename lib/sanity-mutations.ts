/**
 * Sanity Mutations
 * 
 * Client-side mutations for Sanity data
 */

import { sanityClient as client } from './sanity'

/**
 * Update user's selected template
 */
export async function updateProfileTemplate(clerkUserId: string, templateId: string) {
    // Find the profile with this clerkUserId
    const profile = await client.fetch(
        `*[_type == "profile" && clerkUserId == $clerkUserId][0]`,
        { clerkUserId }
    )

    if (!profile) {
        throw new Error('Profile not found')
    }

    // Update the template
    return await client
        .patch(profile._id)
        .set({ selectedTemplate: templateId })
        .commit()
}

/**
 * Create or update profile with template
 */
export async function upsertProfileTemplate(clerkUserId: string, templateId: string) {
    const profile = await client.fetch(
        `*[_type == "profile" && clerkUserId == $clerkUserId][0]`,
        { clerkUserId }
    )

    if (profile) {
        return updateProfileTemplate(clerkUserId, templateId)
    }

    // If no profile exists, this would need more data
    throw new Error('Cannot create profile with only template - use full profile creation')
}
