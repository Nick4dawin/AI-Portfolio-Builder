import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IPost extends Document {
    userId: mongoose.Types.ObjectId
    clerkUserId: string

    title: string
    slug: string
    excerpt?: string
    content: string
    featuredImageUrl?: string
    category?: string
    publishedAt?: Date
    readTime?: number
    tags: string[]
    published: boolean

    createdAt: Date
    updatedAt: Date
}

const PostSchema = new Schema<IPost>(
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
        excerpt: {
            type: String,
        },
        content: {
            type: String,
            required: true,
        },
        featuredImageUrl: {
            type: String,
        },
        category: {
            type: String,
        },
        publishedAt: {
            type: Date,
        },
        readTime: {
            type: Number,
        },
        tags: [
            {
                type: String,
            },
        ],
        published: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
)

// Compound index for user + slug uniqueness
PostSchema.index({ clerkUserId: 1, slug: 1 }, { unique: true })

const Post: Model<IPost> =
    mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema)

export default Post
