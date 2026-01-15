import { defineType, defineField } from 'sanity'
import { getInitialClerkUserId } from '../lib/documentFiltering'

export default defineType({
    name: 'education',
    title: 'Education',
    type: 'document',
    fields: [
        defineField({
            name: 'clerkUserId',
            title: 'Clerk User ID',
            type: 'string',
            description: 'Links this education entry to a specific user account',
            validation: (Rule) => Rule.required(),
            readOnly: true,
            hidden: true,
            initialValue: getInitialClerkUserId,
        }),
        defineField({
            name: 'user',
            title: 'User',
            type: 'reference',
            to: [{ type: 'portfolioUser' }],
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'institution',
            title: 'Institution',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'degree',
            title: 'Degree',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'field',
            title: 'Field of Study',
            type: 'string',
        }),
        defineField({
            name: 'startDate',
            title: 'Start Date',
            type: 'date',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'endDate',
            title: 'End Date',
            type: 'date',
        }),
        defineField({
            name: 'current',
            title: 'Currently Studying',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'logo',
            title: 'Institution Logo',
            type: 'image',
        }),
    ],
    preview: {
        select: {
            title: 'degree',
            subtitle: 'institution',
            media: 'logo',
        },
    },
})
