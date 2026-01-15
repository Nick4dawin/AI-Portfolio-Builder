/**
 * Sanity Document Actions Plugin
 * 
 * Automatically assigns clerkUserId to new documents based on current user
 */

import { DocumentActionComponent } from 'sanity'

// This will be set by the Studio when it loads
let currentClerkUserId: string | null = null

/**
 * Set the current Clerk user ID (called from Studio app)
 */
export function setCurrentClerkUserId(userId: string | null) {
    currentClerkUserId = userId
}

/**
 * Get the current Clerk user ID
 */
export function getCurrentClerkUserId(): string | null {
    return currentClerkUserId
}

/**
 * Check if user is admin based on environment variable
 */
export function isAdmin(clerkUserId: string | null): boolean {
    if (!clerkUserId) return false

    const adminIds = process.env.NEXT_PUBLIC_ADMIN_CLERK_IDS?.split(',').map(id => id.trim()) || []
    return adminIds.includes(clerkUserId)
}

/**
 * Get initial value for clerkUserId field
 */
export function getInitialClerkUserId() {
    return currentClerkUserId || ''
}

/**
 * Document filter for GROQ queries
 * Returns filter string to limit documents to current user (or all for admins)
 * Also shows documents without clerkUserId for migration
 */
export function getUserFilter(documentType: string): string {
    const userId = getCurrentClerkUserId()

    // Admins see everything
    if (isAdmin(userId)) {
        return ''
    }

    // Regular users see their own documents OR documents without clerkUserId (for migration)
    if (!userId) {
        return `&& !defined(clerkUserId)` // No user ID = see only unassigned documents
    }

    return `&& (clerkUserId == "${userId}" || !defined(clerkUserId))`
}

/**
 * Create filtered list for a document type
 */
export function createFilteredList(S: any, documentType: string, title: string) {
    const filter = getUserFilter(documentType)

    return S.listItem()
        .title(title)
        .child(
            S.documentList()
                .title(title)
                .filter(`_type == "${documentType}" ${filter}`)
        )
}
