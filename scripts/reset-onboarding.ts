import mongoose from 'mongoose'
import User from '../lib/models/User'

const MONGODB_URI = 'mongodb+srv://sagnik4dawin:IUDBAJFnE6bbpFJn@sagnikmongo.hy6vrrn.mongodb.net/folium'

async function resetOnboarding() {
    try {
        console.log('🔌 Connecting to MongoDB...')
        await mongoose.connect(MONGODB_URI)
        console.log('✅ Connected successfully!')

        console.log('📝 Updating all users to set hasSeenOnboarding = false...')
        const result = await User.updateMany(
            {}, // Match all documents
            { $set: { hasSeenOnboarding: false } }
        )

        console.log('✅ Success!')
        console.log(`   - Matched: ${result.matchedCount} users`)
        console.log(`   - Modified: ${result.modifiedCount} users`)

        // Verify the update
        const usersWithFlag = await User.countDocuments({ hasSeenOnboarding: false })
        const usersWithoutFlag = await User.countDocuments({ hasSeenOnboarding: { $ne: false } })

        console.log('\n📊 Verification:')
        console.log(`   - Users with hasSeenOnboarding = false: ${usersWithFlag}`)
        console.log(`   - Users with hasSeenOnboarding ≠ false: ${usersWithoutFlag}`)

        await mongoose.connection.close()
        console.log('\n🔌 Disconnected from MongoDB')
        process.exit(0)
    } catch (error) {
        console.error('❌ Error:', error)
        process.exit(1)
    }
}

resetOnboarding()
