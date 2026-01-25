import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'
import Project from '@/lib/models/Project'
import Experience from '@/lib/models/Experience'
import Education from '@/lib/models/Education'
import Skill from '@/lib/models/Skill'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        const user = await currentUser()

        if (!userId || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()

        await connectDB()

        // 1. Ensure User Exists in MongoDB
        const email = user.emailAddresses[0]?.emailAddress
        const displayName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User'
        const username = user.username || userId.toLowerCase()

        const mongoUser = await User.findOneAndUpdate(
            { clerkUserId: userId },
            {
                $set: {
                    username,
                    displayName,
                    email,
                    imageUrl: user.imageUrl,
                },
            },
            { upsert: true, new: true }
        )

        // 2. Update Profile Information
        if (data.personalInfo) {
            await User.findByIdAndUpdate(mongoUser._id, {
                $set: {
                    tagline: data.personalInfo.tagline || data.personalInfo.bio?.substring(0, 200) || 'Software Developer',
                    bio: data.personalInfo.bio,
                    location: data.personalInfo.location,
                    socialLinks: data.personalInfo.socialLinks?.map((l: any) => ({
                        platform: l.platform,
                        url: l.url
                    })) || [],
                },
            })
        }

        // 3. Add Education
        if (data.education && Array.isArray(data.education)) {
            const educationDocs = data.education.map((edu: any) => ({
                userId: mongoUser._id,
                clerkUserId: userId,
                institution: edu.school || edu.institution,
                degree: edu.degree,
                field: edu.fieldOfStudy || edu.field,
                startDate: edu.startDate || new Date(),
                endDate: edu.endDate !== 'Present' ? edu.endDate : undefined,
                current: edu.endDate === 'Present',
                description: edu.description,
            }))
            await Education.insertMany(educationDocs)
        }

        // 4. Add Experience
        if (data.experience && Array.isArray(data.experience)) {
            const experienceDocs = data.experience.map((exp: any) => ({
                userId: mongoUser._id,
                clerkUserId: userId,
                company: exp.company,
                position: exp.position,
                location: exp.location,
                startDate: exp.startDate || new Date(),
                endDate: exp.endDate !== 'Present' ? exp.endDate : undefined,
                current: exp.endDate === 'Present',
                description: exp.description,
                technologies: exp.technologies || [],
            }))
            await Experience.insertMany(experienceDocs)
        }

        // 5. Add Projects
        let createdProjectIds: string[] = []
        if (data.projects && Array.isArray(data.projects)) {
            const projectDocs = data.projects.map((proj: any) => {
                const slug = (proj.name || proj.title)
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-|-$/g, '')

                return {
                    userId: mongoUser._id,
                    clerkUserId: userId,
                    title: proj.name || proj.title,
                    slug: `${slug}-${Date.now()}`,
                    shortDescription: proj.description?.substring(0, 200) || '',
                    fullDescription: proj.description,
                    technologies: proj.technologies || [],
                    liveUrl: proj.link || proj.liveUrl,
                    githubUrl: proj.githubUrl,
                    category: 'other',
                    // Mark for background generation
                    imageGenerationStatus: 'pending'
                }
            })
            const insertedProjects = await Project.insertMany(projectDocs)
            createdProjectIds = insertedProjects.map(p => p._id.toString())
        }

        // 6. Add Skills
        if (data.skills && Array.isArray(data.skills)) {
            const skillDocs = data.skills.map((skillItem: any) => ({
                userId: mongoUser._id,
                clerkUserId: userId,
                name: typeof skillItem === 'string' ? skillItem : skillItem.name,
                category: typeof skillItem === 'string' ? 'other' : (skillItem.category || 'other'),
                proficiency: typeof skillItem === 'string' ? 'intermediate' : (skillItem.proficiency || 'intermediate'),
            }))
            await Skill.insertMany(skillDocs)
        }

        return NextResponse.json({ success: true, projectIds: createdProjectIds })
    } catch (error) {
        console.error('Error saving to MongoDB:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

