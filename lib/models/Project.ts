import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IProject extends Document {
    userId: mongoose.Types.ObjectId
    clerkUserId: string

    title: string
    slug: string
    shortDescription: string
    fullDescription?: string
    featuredImage?: {
        url: string
        alt: string
    }
    imageGenerationStatus?: 'idle' | 'generating' | 'completed' | 'failed' | 'pending'
    technologies: string[]
    liveUrl?: string
    githubUrl?: string
    featured: boolean
    category: 'web' | 'mobile' | 'design' | 'opensource' | 'other'
    startDate?: Date

    createdAt: Date
    updatedAt: Date
}

const ProjectSchema = new Schema<IProject>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        clerkUserId: {
            type: String,
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: true,
        },
        slug: {
            type: String,
            required: true,
        },
        shortDescription: {
            type: String,
            required: true,
            maxlength: 200,
        },
        fullDescription: {
            type: String,
        },
        featuredImage: {
            url: String,
            alt: String
        },
        imageGenerationStatus: {
            type: String,
            enum: ['idle', 'generating', 'completed', 'failed', 'pending'],
            default: 'idle'
        },
        technologies: [
            {
                type: String,
            },
        ],
        liveUrl: {
            type: String,
        },
        githubUrl: {
            type: String,
        },
        featured: {
            type: Boolean,
            default: false,
        },
        category: {
            type: String,
            enum: ['web', 'mobile', 'design', 'opensource', 'other'],
            required: true,
        },
        startDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
)

// Compound index for user + slug uniqueness
ProjectSchema.index({ clerkUserId: 1, slug: 1 }, { unique: true })

const Project: Model<IProject> =
    mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema)

export default Project
