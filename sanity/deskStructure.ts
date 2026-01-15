/**
 * Custom Desk Structure for Multi-Tenant Filtering
 * 
 * Filters documents based on current user's Clerk ID
 */

import { StructureBuilder } from 'sanity/desk'
import { createFilteredList, isAdmin, getCurrentClerkUserId } from './lib/documentFiltering'

export const deskStructure = (S: StructureBuilder) => {
    const userId = getCurrentClerkUserId()
    const userIsAdmin = isAdmin(userId)

    return S.list()
        .title('Content')
        .items([
            // Admin indicator
            ...(userIsAdmin ? [
                S.listItem()
                    .title('🔑 Admin Mode - Viewing All Content')
                    .child(
                        S.document()
                            .schemaType('portfolioUser')
                            .documentId('admin-info')
                    )
            ] : []),

            S.divider(),

            // Profile
            createFilteredList(S, 'profile', 'My Profile'),

            // Projects
            createFilteredList(S, 'project', 'My Projects'),

            // Education
            createFilteredList(S, 'education', 'My Education'),

            // Experience
            createFilteredList(S, 'experience', 'My Experience'),

            // Skills
            createFilteredList(S, 'skill', 'My Skills'),

            // Blog Posts
            createFilteredList(S, 'post', 'My Blog Posts'),

            S.divider(),

            // Portfolio Users (admin only or own user)
            userIsAdmin
                ? S.listItem()
                    .title('All Users')
                    .child(
                        S.documentList()
                            .title('Portfolio Users')
                            .filter('_type == "portfolioUser"')
                    )
                : S.listItem()
                    .title('My Account')
                    .child(
                        S.documentList()
                            .title('My Account')
                            .filter(`_type == "portfolioUser" && clerkId == "${userId}"`)
                    ),
        ])
}
