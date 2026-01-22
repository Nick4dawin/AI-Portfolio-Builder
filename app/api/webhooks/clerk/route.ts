import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { createOrUpdateUser, getUserByUsername } from '@/lib/portfolio-data'

export async function POST(req: Request) {
    // You can find this in the Clerk Dashboard -> Webhooks -> choose the webhook
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

    if (!WEBHOOK_SECRET) {
        throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
    }

    // Get the headers
    const headerPayload = headers()
    const svix_id = headerPayload.get("svix-id")
    const svix_timestamp = headerPayload.get("svix-timestamp")
    const svix_signature = headerPayload.get("svix-signature")

    // If there are no headers, error out
    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response('Error occured -- no svix headers', {
            status: 400
        })
    }

    // Get the body
    const payload = await req.json()
    const body = JSON.stringify(payload)

    // Create a new Svix instance with your secret.
    const wh = new Webhook(WEBHOOK_SECRET)

    let evt: WebhookEvent

    // Verify the payload with the headers
    try {
        evt = wh.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature,
        }) as WebhookEvent
    } catch (err) {
        console.error('Error verifying webhook:', err)
        return new Response('Error occured', {
            status: 400
        })
    }

    // Handle the event
    const eventType = evt.type
    console.log(`Webhook with ID ${evt.data.id} and type ${eventType}`)

    if (eventType === 'user.created' || eventType === 'user.updated') {
        const { id, email_addresses, first_name, last_name, username: clerkUsername, image_url } = evt.data
        const email = email_addresses && email_addresses.length > 0 ? email_addresses[0].email_address : undefined

        const firstName = first_name
        const lastName = last_name
        const displayName = `${firstName || ''} ${lastName || ''}`.trim() || clerkUsername || 'New User'

        let username = clerkUsername || id.toLowerCase()

        // Generate custom slug for user.created only? 
        // Or if username is not strictly set? 
        // The user wants firstName-lastName-counter.
        // We probably should only set this on creation or if it's missing.
        // But if we want to enforce it, we do it here.
        if (firstName && lastName) {
            const baseSlug = `${firstName.toLowerCase()}-${lastName.toLowerCase()}`.replace(/[^a-z0-9-]/g, '')
            if (baseSlug) {
                username = baseSlug
                // Check uniqueness only if it's a new user or username changed?
                // Ideally we check if username exists and belongs to SOMEONE ELSE.
                // For simplicity, we assume we want to enforce this format.

                // Note: This check might be expensive if many users exist with same name.
                // Also, we need to handle updates carefully so we don't change username unnecessarily?
                // For now, let's implement the generation.

                // If it's an update, we might want to keep existing username if possible?
                // But the requirement is specific. Let's start with basic generation.
                let counter = 1
                let tempUsername = username
                let existingUser = await getUserByUsername(tempUsername)

                // While exists and not self (if we could check self, but we are creating/updating based on Clerk ID)
                // Actually getUserByUsername returns a user object. We should check if it's the SAME user.
                while (existingUser && existingUser.clerkUserId !== id) {
                    tempUsername = `${username}-${counter}`
                    existingUser = await getUserByUsername(tempUsername)
                    counter++
                }
                username = tempUsername
            }
        }

        // Create user in MongoDB
        try {
            await createOrUpdateUser({
                clerkUserId: id,
                email,
                username,
                displayName,
                imageUrl: image_url,
            })

            return new Response('User created/updated in MongoDB', { status: 200 })
        } catch (error) {
            console.error('Error creating MongoDB user:', error)
            return new Response('Error creating MongoDB user', { status: 500 })
        }
    }

    return new Response('', { status: 200 })
}

