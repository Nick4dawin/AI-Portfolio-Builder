import { connectDB } from './mongodb'
import User from './models/User'

/**
 * Credit pricing configuration
 * Reads from environment variables with sensible defaults
 */
export const CREDIT_COSTS = {
    RESUME_UPLOAD: parseInt(process.env.CREDITS_RESUME_UPLOAD || '5', 10),
    AI_CHAT: parseInt(process.env.CREDITS_AI_CHAT || '2', 10),
    ATS_ANALYSIS: parseInt(process.env.CREDITS_ATS_ANALYSIS || '3', 10),
} as const

export type CreditAction = keyof typeof CREDIT_COSTS

/**
 * Get the cost of a specific action
 */
export function getCreditCost(action: CreditAction): number {
    return CREDIT_COSTS[action]
}

/**
 * Check if user has enough credits and deduct them
 * @returns { success: boolean, error?: string, newBalance?: number }
 */
export async function checkAndDeductCredits(
    clerkUserId: string,
    action: CreditAction
): Promise<{ success: boolean; error?: string; newBalance?: number }> {
    try {
        await connectDB()

        const cost = getCreditCost(action)

        // Find user
        const user = await User.findOne({ clerkUserId })

        if (!user) {
            return { success: false, error: 'User not found' }
        }

        // Lifetime users have unlimited credits
        if (user.isLifetime) {
            return { success: true, newBalance: Infinity }
        }

        // Check if user has enough credits
        if (user.credits < cost) {
            return {
                success: false,
                error: `Insufficient credits. This action costs ${cost} credits but you only have ${user.credits}.`,
            }
        }

        // Deduct credits
        user.credits -= cost
        await user.save({ validateBeforeSave: false }) // Skip validation to avoid errors from existing invalid social link data

        console.log(`✅ Deducted ${cost} credits for ${action}. New balance: ${user.credits}`)

        return { success: true, newBalance: user.credits }
    } catch (error) {
        console.error('Error checking/deducting credits:', error)
        return { success: false, error: 'Failed to process credits' }
    }
}

/**
 * Get all credit costs (for displaying in UI)
 */
export function getAllCreditCosts() {
    return {
        resumeUpload: CREDIT_COSTS.RESUME_UPLOAD,
        aiChat: CREDIT_COSTS.AI_CHAT,
        atsAnalysis: CREDIT_COSTS.ATS_ANALYSIS,
    }
}
