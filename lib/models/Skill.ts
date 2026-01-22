import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ISkill extends Document {
    userId: mongoose.Types.ObjectId
    clerkUserId: string

    name: string
    category: 'frontend' | 'backend' | 'design' | 'tools' | 'soft' | 'other'
    proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert'
    icon?: string
    yearsOfExperience?: number

    createdAt: Date
    updatedAt: Date
}

const SkillSchema = new Schema<ISkill>(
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
        name: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ['frontend', 'backend', 'design', 'tools', 'soft', 'other'],
            required: true,
        },
        proficiency: {
            type: String,
            enum: ['beginner', 'intermediate', 'advanced', 'expert'],
            required: true,
        },
        icon: {
            type: String,
        },
        yearsOfExperience: {
            type: Number,
        },
    },
    {
        timestamps: true,
    }
)

const Skill: Model<ISkill> =
    mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema)

export default Skill
