import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IEducation extends Document {
    userId: mongoose.Types.ObjectId
    clerkUserId: string

    institution: string
    degree: string
    field?: string
    startDate: Date
    endDate?: Date
    current: boolean
    description?: string
    logoUrl?: string

    createdAt: Date
    updatedAt: Date
}

const EducationSchema = new Schema<IEducation>(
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
        institution: {
            type: String,
            required: true,
        },
        degree: {
            type: String,
            required: true,
        },
        field: {
            type: String,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
        },
        current: {
            type: Boolean,
            default: false,
        },
        description: {
            type: String,
        },
        logoUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
)

const Education: Model<IEducation> =
    mongoose.models.Education || mongoose.model<IEducation>('Education', EducationSchema)

export default Education
