import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'portfolioUser',
    title: 'Portfolio User',
    type: 'document',
    fields: [
        defineField({
            name: 'username',
            title: 'Username',
            type: 'slug',
            description: 'Unique username for the portfolio URL (e.g., johndoe)',
            validation: (Rule) => Rule.required(),
            options: {
                source: 'displayName',
                maxLength: 50,
            },
        }),
        defineField({
            name: 'displayName',
            title: 'Display Name',
            type: 'string',
            description: 'Full name displayed on the portfolio',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'imageUrl',
            title: 'Profile Image URL',
            type: 'url',
            description: 'URL to the user profile image',
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            validation: (Rule) => Rule.email(),
        }),
        defineField({
            name: 'clerkUserId',
            title: 'Clerk User ID',
            type: 'string',
            description: 'Link to Clerk authentication',
            readOnly: true,
        }),
        defineField({
            name: 'createdAt',
            title: 'Created At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        }),
    ],
    preview: {
        select: {
            title: 'displayName',
            subtitle: 'username.current',
        },
    },
})
