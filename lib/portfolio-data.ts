import { connectDB } from './mongodb'
import User from './models/User'
import Project from './models/Project'
import Experience from './models/Experience'
import Education from './models/Education'
import Skill from './models/Skill'
import Post from './models/Post'

/**
 * Fetch complete portfolio data for a user by username
 */
export async function getUserPortfolio(username: string) {
    await connectDB()

    const user = await User.findOne({ username }).lean()

    if (!user) {
        return null
    }

    const clerkUserId = user.clerkUserId

    const [projects, experience, education, skills, posts] = await Promise.all([
        Project.find({ clerkUserId }).sort({ startDate: -1 }).lean(),
        Experience.find({ clerkUserId }).sort({ startDate: -1 }).lean(),
        Education.find({ clerkUserId }).sort({ startDate: -1 }).lean(),
        Skill.find({ clerkUserId }).lean(),
        Post.find({ clerkUserId, published: true }).sort({ publishedAt: -1 }).lean(),
    ])

    return {
        user: {
            displayName: user.displayName,
            username: user.username,
            email: user.email,
        },
        profile: {
            fullName: user.displayName,
            tagline: user.tagline,
            bio: user.bio,
            avatar: user.avatarUrl ? { asset: { url: user.avatarUrl } } : undefined,
            location: user.location,
            email: user.email,
            resumeUrl: user.resumeUrl,
            selectedTemplate: user.selectedTemplate,
            socialLinks: user.socialLinks?.map((link: any) => ({
                platform: link.platform,
                url: link.url,
            })) || [],
            user: {
                displayName: user.displayName,
                username: user.username,
                email: user.email,
            },
        },
        projects: projects.map((p) => ({
            title: p.title,
            slug: { current: p.slug },
            shortDescription: p.shortDescription,
            description: p.fullDescription,
            featuredImage: p.featuredImage?.url ? { asset: { url: p.featuredImage.url } } : undefined,
            technologies: p.technologies,
            liveUrl: p.liveUrl,
            githubUrl: p.githubUrl,
            featured: p.featured,
            category: p.category,
            startDate: p.startDate ? new Date(p.startDate).toISOString() : null,
        })),
        experience: experience.map((e) => ({
            company: e.company,
            position: e.position,
            location: e.location,
            employmentType: e.employmentType,
            startDate: e.startDate ? new Date(e.startDate).toISOString() : null,
            endDate: e.endDate ? new Date(e.endDate).toISOString() : null,
            current: e.current,
            description: e.description,
            technologies: e.technologies,
            companyLogo: e.companyLogoUrl ? { asset: { url: e.companyLogoUrl } } : undefined,
        })),
        education: education.map((e) => ({
            institution: e.institution,
            degree: e.degree,
            field: e.field,
            startDate: e.startDate ? new Date(e.startDate).toISOString() : null,
            endDate: e.endDate ? new Date(e.endDate).toISOString() : null,
            current: e.current,
            description: e.description,
            logo: e.logoUrl ? { asset: { url: e.logoUrl } } : undefined,
        })),
        skills: skills.map((s) => ({
            name: s.name,
            category: s.category,
            proficiency: s.proficiency,
            icon: s.icon,
            yearsOfExperience: s.yearsOfExperience,
        })),
        posts: posts.map((p) => ({
            title: p.title,
            slug: { current: p.slug },
            excerpt: p.excerpt,
            content: p.content,
            featuredImage: p.featuredImageUrl ? { asset: { url: p.featuredImageUrl } } : undefined,
            category: p.category,
            publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
            readTime: p.readTime,
            tags: p.tags,
        })),
    }
}

/**
 * Get all usernames for static generation
 */
export async function getAllUsernames() {
    await connectDB()
    const users = await User.find({}, 'username').lean()
    return users.map((u) => u.username)
}

/**
 * Get user by Clerk ID
 */
export async function getUserByClerkId(clerkId: string) {
    await connectDB()
    const user = await User.findOne({ clerkUserId: clerkId }).lean()

    if (!user) {
        return null
    }

    return {
        _id: user._id.toString(),
        username: { current: user.username },
        displayName: user.displayName,
        email: user.email,
        clerkUserId: user.clerkUserId,
    }
}

/**
 * Get user by username
 */
export async function getUserByUsername(username: string) {
    await connectDB()
    const user = await User.findOne({ username }).lean()
    return user
}

/**
 * Create or update user from Clerk webhook
 */
export async function createOrUpdateUser(data: {
    clerkUserId: string
    email?: string
    username: string
    displayName: string
    imageUrl?: string
}) {
    await connectDB()

    const user = await User.findOneAndUpdate(
        { clerkUserId: data.clerkUserId },
        {
            $set: {
                username: data.username,
                displayName: data.displayName,
                email: data.email,
                imageUrl: data.imageUrl,
            },
        },
        { upsert: true, new: true }
    )

    return user
}
