import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IUser extends Document {
    clerkUserId: string
    username: string
    displayName: string
    email?: string
    imageUrl?: string

    // Profile fields
    tagline?: string
    bio?: string
    avatarUrl?: string
    location?: string
    resumeUrl?: string
    selectedTemplate: 'professional' | 'modern' | 'creative'
    socialLinks: Array<{
        platform: string
        url: string
    }>

    createdAt: Date
    updatedAt: Date
}

const UserSchema = new Schema<IUser>(
    {
        clerkUserId: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        username: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        displayName: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            sparse: true,
        },
        imageUrl: {
            type: String,
        },

        // Profile fields
        tagline: {
            type: String,
        },
        bio: {
            type: String,
        },
        avatarUrl: {
            type: String,
        },
        location: {
            type: String,
        },
        resumeUrl: {
            type: String,
        },
        selectedTemplate: {
            type: String,
            enum: ['professional', 'modern', 'creative'],
            default: 'professional',
        },
        socialLinks: [
            {
                platform: {
                    type: String,
                    enum: ['github', 'linkedin', 'twitter', 'instagram', 'medium', 'devto'],
                },
                url: {
                    type: String,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
)

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)

export default User
