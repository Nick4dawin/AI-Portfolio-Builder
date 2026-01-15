/**
 * Migration Script: Add clerkUserId to Existing Documents
 * 
 * Run this script to assign clerkUserId to documents that don't have it yet
 * 
 * Usage:
 * 1. Make sure you're logged in as the user who owns these documents
 * 2. Open browser console on Studio page
 * 3. Copy and paste this entire script
 * 4. Press Enter
 * 
 * Or run from terminal:
 * npx tsx scripts/migrate-existing-documents.ts
 */

// Load environment variables
import { config } from 'dotenv'
import { resolve } from 'path'

// Load .env.local
config({ path: resolve(process.cwd(), '.env.local') })

import { createClient } from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
const token = process.env.SANITY_API_TOKEN

if (!projectId || !dataset || !token) {
    console.error('❌ Missing required environment variables!')
    console.error('Please ensure these are set in .env.local:')
    console.error('- NEXT_PUBLIC_SANITY_PROJECT_ID')
    console.error('- NEXT_PUBLIC_SANITY_DATASET')
    console.error('- SANITY_API_TOKEN')
    process.exit(1)
}

const client = createClient({
    projectId,
    dataset,
    token,
    apiVersion: '2024-01-01',
    useCdn: false
})

/**
 * Migrate documents by assigning clerkUserId based on the linked user's clerkId
 */
async function migrateDocuments() {
    console.log('🔄 Starting migration...')

    const documentTypes = ['profile', 'project', 'education', 'experience', 'skill', 'post']
    let totalUpdated = 0

    for (const docType of documentTypes) {
        console.log(`\n📁 Migrating ${docType} documents...`)

        // Get all documents of this type without clerkUserId
        const documents = await client.fetch(
            `*[_type == $docType && !defined(clerkUserId)] {
                _id,
                user->{clerkId}
            }`,
            { docType }
        )

        console.log(`Found ${documents.length} ${docType} documents to migrate`)

        for (const doc of documents) {
            const clerkId = doc.user?.clerkId

            if (clerkId) {
                try {
                    await client
                        .patch(doc._id)
                        .set({ clerkUserId: clerkId })
                        .commit()

                    console.log(`✅ Updated ${docType}: ${doc._id}`)
                    totalUpdated++
                } catch (error) {
                    console.error(`❌ Failed to update ${doc._id}:`, error)
                }
            } else {
                console.warn(`⚠️  No clerk ID found for ${doc._id}, skipping`)
            }
        }
    }

    console.log(`\n✨ Migration complete! Updated ${totalUpdated} documents`)
}

// Run if executed directly
if (require.main === module) {
    migrateDocuments()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error('Migration failed:', error)
            process.exit(1)
        })
}

export { migrateDocuments }
