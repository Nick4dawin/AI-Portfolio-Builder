import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { createSanityUser, adminClient } from '@/lib/sanity-admin'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        const user = await currentUser()

        if (!userId || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()

        // 1. Ensure Sanity User Exists
        const email = user.emailAddresses[0]?.emailAddress
        const displayName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User'
        const username = user.username || userId.toLowerCase()

        const sanityUser = await createSanityUser({
            clerkUserId: userId,
            email,
            username,
            displayName,
            imageUrl: user.imageUrl,
        })

        const userRef = { _type: 'reference', _ref: sanityUser._id }

        // 2. Transaction to create all documents
        const transaction = adminClient.transaction()

        // Update Profile
        if (data.personalInfo) {
            // Find existing profile or create new
            const existingProfile = await adminClient.fetch(
                `*[_type == "profile" && user._ref == $userId][0]._id`,
                { userId: sanityUser._id }
            )

            const profileDoc = {
                _type: 'profile',
                user: userRef,
                clerkUserId: userId, // Critical for subsequent lookups
                tagline: data.personalInfo.bio?.substring(0, 100) || 'Software Developer',
                bio: data.personalInfo.bio,
                location: data.personalInfo.location,
                socialLinks: data.personalInfo.socialLinks?.map((l: any) => ({
                    _key: Math.random().toString(36).substring(7),
                    platform: l.platform,
                    url: l.url
                }))
            }

            if (existingProfile) {
                transaction.patch(existingProfile, p => p.set(profileDoc))
            } else {
                transaction.create(profileDoc)
            }
        }

        // Education
        if (data.education && Array.isArray(data.education)) {
            data.education.forEach((edu: any) => {
                transaction.create({
                    _type: 'education',
                    user: userRef,
                    school: edu.school,
                    degree: edu.degree,
                    fieldOfStudy: edu.fieldOfStudy,
                    startDate: edu.startDate || new Date().toISOString(),
                    endDate: edu.endDate !== 'Present' ? edu.endDate : undefined,
                    description: edu.description
                })
            })
        }

        // Experience
        if (data.experience && Array.isArray(data.experience)) {
            data.experience.forEach((exp: any) => {
                transaction.create({
                    _type: 'experience',
                    user: userRef,
                    company: exp.company,
                    position: exp.position,
                    startDate: exp.startDate || new Date().toISOString(),
                    endDate: exp.endDate !== 'Present' ? exp.endDate : undefined,
                    description: exp.description
                })
            })
        }

        // Projects
        if (data.projects && Array.isArray(data.projects)) {
            data.projects.forEach((proj: any) => {
                transaction.create({
                    _type: 'project',
                    user: userRef,
                    title: proj.name,
                    slug: { _type: 'slug', current: proj.name.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substring(7) },
                    shortDescription: proj.description?.substring(0, 200),
                    description: convertToPortableText(proj.description), // Convert to blocks if needed, sticking to string for now if schema allows plain text? 
                    // Wait, project description is likely Portable Text block array.
                    // For simplicity, we'll put it in a simple block.
                    technologies: proj.technologies,
                    liveUrl: proj.link,
                })
            })
        }

        // Skills
        if (data.skills && Array.isArray(data.skills)) {
            data.skills.forEach((skillName: string) => {
                transaction.create({
                    _type: 'skill',
                    user: userRef,
                    name: skillName,
                    // icon? 
                })
            })
        }

        await transaction.commit()

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error saving to Sanity:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

function convertToPortableText(text: string) {
    if (!text) return []
    return [
        {
            _type: 'block',
            _key: Math.random().toString(36).substring(7),
            children: [
                {
                    _type: 'span',
                    _key: Math.random().toString(36).substring(7),
                    text: text,
                    marks: [],
                }
            ],
            markDefs: [],
            style: 'normal'
        }
    ]
}
