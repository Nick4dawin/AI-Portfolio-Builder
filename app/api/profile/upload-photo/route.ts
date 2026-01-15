import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { adminClient } from '@/lib/sanity-admin'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const formData = await req.formData()
        const photo = formData.get('photo') as File

        if (!photo) {
            return NextResponse.json({ error: 'No photo provided' }, { status: 400 })
        }

        // Upload to Sanity
        const buffer = await photo.arrayBuffer()
        const asset = await adminClient.assets.upload('image', Buffer.from(buffer), {
            filename: photo.name
        })

        // Update user's profile with avatar
        const profile = await adminClient.fetch(
            `*[_type == "profile" && clerkUserId == $userId][0]._id`,
            { userId }
        )

        if (profile) {
            await adminClient
                .patch(profile)
                .set({
                    avatar: {
                        _type: 'image',
                        asset: {
                            _type: 'reference',
                            _ref: asset._id
                        }
                    }
                })
                .commit()
        }

        return NextResponse.json({ success: true, assetId: asset._id })
    } catch (error) {
        console.error('Photo upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
