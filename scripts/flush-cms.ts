/**
 * Flush All CMS Content
 * 
 * WARNING: This will DELETE ALL documents from your Sanity dataset!
 * Use this only for testing/development.
 * 
 * Usage: npx tsx scripts/flush-cms.ts
 */

// Load environment variables
import { config } from 'dotenv'
import { resolve } from 'path'
import * as readline from 'readline'

// Load .env.local
config({ path: resolve(process.cwd(), '.env.local') })

import { createClient } from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
const token = process.env.SANITY_API_TOKEN

if (!projectId || !dataset || !token) {
    console.error('❌ Missing required environment variables!')
    console.error('Please ensure these are set in .env.local')
    process.exit(1)
}

const client = createClient({
    projectId,
    dataset,
    token,
    apiVersion: '2024-01-01',
    useCdn: false
})

async function askConfirmation(question: string): Promise<boolean> {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close()
            resolve(answer.toLowerCase() === 'yes' || answer.toLowerCase() === 'y')
        })
    })
}

async function flushAllContent() {
    console.log('🗑️  Sanity CMS Flush Script')
    console.log('='.repeat(50))
    console.log(`Project: ${projectId}`)
    console.log(`Dataset: ${dataset}`)
    console.log('='.repeat(50))

    // Get count of all documents
    const count = await client.fetch('count(*[!(_id in path("_.**"))])')

    console.log(`\n📊 Found ${count} documents to delete\n`)

    if (count === 0) {
        console.log('✨ No documents to delete. Database is already empty!')
        return
    }

    // Ask for confirmation
    const confirmed = await askConfirmation(
        `⚠️  Are you sure you want to DELETE ALL ${count} documents? (yes/no): `
    )

    if (!confirmed) {
        console.log('\n❌ Deletion cancelled.')
        return
    }

    // Double confirmation for safety
    const doubleConfirmed = await askConfirmation(
        '⚠️  This action cannot be undone! Type "yes" again to confirm: '
    )

    if (!doubleConfirmed) {
        console.log('\n❌ Deletion cancelled.')
        return
    }

    console.log('\n🗑️  Deleting all documents...\n')

    // Delete all documents (excluding system documents)
    const transaction = client.transaction()

    // Fetch all document IDs
    const documentIds = await client.fetch('*[!(_id in path("_.**"))]._id')

    // Add delete operations to transaction
    documentIds.forEach((id: string) => {
        transaction.delete(id)
    })

    // Commit the transaction
    try {
        await transaction.commit()
        console.log(`✅ Successfully deleted ${documentIds.length} documents!`)
        console.log('\n🎉 Your Sanity CMS is now empty and ready for fresh content!')
    } catch (error) {
        console.error('❌ Error deleting documents:', error)
        process.exit(1)
    }
}

// Run if executed directly
if (require.main === module) {
    flushAllContent()
        .then(() => process.exit(0))
        .catch((error) => {
            console.error('Flush failed:', error)
            process.exit(1)
        })
}

export { flushAllContent }
