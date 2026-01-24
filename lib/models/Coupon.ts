import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICoupon extends Document {
    code: string
    discountType: 'percent' | 'fixed'
    value: number // Percentage (0-100) or Amount
    maxUses: number
    usedCount: number
    expiresAt?: Date
    isActive: boolean
    createdAt: Date
    updatedAt: Date
}

const CouponSchema = new Schema<ICoupon>(
    {
        code: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
        },
        discountType: {
            type: String,
            enum: ['percent', 'fixed'],
            required: true,
        },
        value: {
            type: Number,
            required: true,
        },
        maxUses: {
            type: Number,
            default: 100,
        },
        usedCount: {
            type: Number,
            default: 0,
        },
        expiresAt: {
            type: Date,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
)

export const Coupon: Model<ICoupon> = mongoose.models.Coupon || mongoose.model<ICoupon>('Coupon', CouponSchema)
