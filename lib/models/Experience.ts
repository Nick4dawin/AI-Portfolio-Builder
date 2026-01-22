import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IExperience extends Document {
    userId: mongoose.Types.ObjectId
    clerkUserId: string

    company: string
    position: string
    location?: string
    employmentType?: 'fulltime' | 'parttime' | 'contract' | 'freelance' | 'internship'
    startDate: Date
    endDate?: Date
    current: boolean
    description?: string
    technologies: string[]
    companyLogoUrl?: string

    createdAt: Date
    updatedAt: Date
}

const ExperienceSchema = new Schema<IExperience>(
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
        company: {
            type: String,
            required: true,
        },
        position: {
            type: String,
            required: true,
        },
        location: {
            type: String,
        },
        employmentType: {
            type: String,
            enum: ['fulltime', 'parttime', 'contract', 'freelance', 'internship'],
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
        technologies: [
            {
                type: String,
            },
        ],
        companyLogoUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
)

const Experience: Model<IExperience> =
    mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema)

export default Experience
