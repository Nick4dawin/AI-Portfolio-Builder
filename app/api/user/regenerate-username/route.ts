import { auth, currentUser } from '@clerk/nextjs/server'
import { createOrUpdateUser, getUserByUsername, getUserByClerkId } from '@/lib/portfolio-data'
import { NextResponse } from 'next/server'

export async function POST() {
    try {
        const { userId } = await auth()
        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 })
        }

        const user = await currentUser()
        if (!user) {
            return new NextResponse('User not found', { status: 404 })
        }

        const firstName = user.firstName
        const lastName = user.lastName
        const email = user.emailAddresses[0]?.emailAddress
        const imageUrl = user.imageUrl

        let username = user.username || userId.toLowerCase()

        // logic to generate new username
        if (firstName && lastName) {
            const baseSlug = `${firstName.toLowerCase()}-${lastName.toLowerCase()}`.replace(/[^a-z0-9-]/g, '')
            if (baseSlug) {
                username = baseSlug

                // Check uniqueness, ensuring we don't conflict with others
                // But allow if it conflicts with self (though here we are changing it, so self conflict irrelevant unless we are idempotent)
                // We want to force a change from ID to Name. 

                let counter = 1
                let tempUsername = username
                let existingUser = await getUserByUsername(tempUsername)

                // While exists and not self (check by clerkUserId)
                while (existingUser && existingUser.clerkUserId !== userId) {
                    tempUsername = `${username}-${counter}`
                    existingUser = await getUserByUsername(tempUsername)
                    counter++
                }
                username = tempUsername
            }
        }

        // Update in DB
        await createOrUpdateUser({
            clerkUserId: userId,
            email,
            username,
            displayName: `${firstName || ''} ${lastName || ''}`.trim() || username,
            imageUrl
        })

        return NextResponse.json({ username })

    } catch (error) {
        console.error('Error regenerating username:', error)
        return new NextResponse('Internal Server Error', { status: 500 })
    }
}
