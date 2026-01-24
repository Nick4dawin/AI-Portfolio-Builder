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

    // SaaS fields
    credits: number
    isLifetime: boolean
    referralCode?: string
    referredBy?: string
    hasSeenOnboarding: boolean
    billingHistory: Array<{
        invoiceId: string
        amount: number
        currency: string
        status: string
        item: string
        date: Date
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
        // SaaS Fields
        credits: {
            type: Number,
            default: 10,
        },
        isLifetime: {
            type: Boolean,
            default: false,
        },
        referralCode: {
            type: String,
            unique: true,
            sparse: true,
            index: true,
        },
        referredBy: {
            type: String, // Clerk ID of the referrer
        },
        hasSeenOnboarding: {
            type: Boolean,
            default: false,
        },
        billingHistory: [
            {
                invoiceId: String,
                amount: Number,
                currency: String,
                status: String,
                item: String, // 'credits_100', 'lifetime', etc.
                date: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        socialLinks: [
            {
                platform: {
                    type: String,
                    enum: ['github', 'linkedin', 'twitter', 'instagram', 'medium', 'devto'],
                    set: (val: string) => val?.toLowerCase(), // Normalize to lowercase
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

// Generate Referral Code pre-save
UserSchema.pre('save', async function () {
    if (!this.referralCode) {
        const { nanoid } = await import('nanoid')
        this.referralCode = nanoid(8).toUpperCase()
    }
})

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)

export default User
