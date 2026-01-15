import { defineType, defineField } from 'sanity'
import { getInitialClerkUserId } from '../lib/documentFiltering'

export default defineType({
    name: 'experience',
    title: 'Experience',
    type: 'document',
    fields: [
        defineField({
            name: 'clerkUserId',
            title: 'Clerk User ID',
            type: 'string',
            description: 'Links this experience entry to a specific user account',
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
            name: 'company',
            title: 'Company',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'position',
            title: 'Position',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
        }),
        defineField({
            name: 'employmentType',
            title: 'Employment Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Full-time', value: 'fulltime' },
                    { title: 'Part-time', value: 'parttime' },
                    { title: 'Contract', value: 'contract' },
                    { title: 'Freelance', value: 'freelance' },
                    { title: 'Internship', value: 'internship' },
                ],
            },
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
            title: 'Current Position',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 5,
        }),
        defineField({
            name: 'technologies',
            title: 'Technologies',
            type: 'array',
            of: [{ type: 'string' }],
        }),
        defineField({
            name: 'companyLogo',
            title: 'Company Logo',
            type: 'image',
        }),
    ],
    preview: {
        select: {
            title: 'position',
            subtitle: 'company',
            media: 'companyLogo',
        },
    },
})
