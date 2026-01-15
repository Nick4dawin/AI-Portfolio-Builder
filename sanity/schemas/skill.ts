import { defineType, defineField } from 'sanity'
import { getInitialClerkUserId } from '../lib/documentFiltering'

export default defineType({
    name: 'skill',
    title: 'Skill',
    type: 'document',
    fields: [
        defineField({
            name: 'clerkUserId',
            title: 'Clerk User ID',
            type: 'string',
            description: 'Links this skill to a specific user account',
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
            name: 'name',
            title: 'Skill Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Frontend', value: 'frontend' },
                    { title: 'Backend', value: 'backend' },
                    { title: 'Design', value: 'design' },
                    { title: 'Tools & DevOps', value: 'tools' },
                    { title: 'Soft Skills', value: 'soft' },
                    { title: 'Other', value: 'other' },
                ],
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'proficiency',
            title: 'Proficiency',
            type: 'string',
            options: {
                list: [
                    { title: 'Beginner', value: 'beginner' },
                    { title: 'Intermediate', value: 'intermediate' },
                    { title: 'Advanced', value: 'advanced' },
                    { title: 'Expert', value: 'expert' },
                ],
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'icon',
            title: 'Icon Name',
            type: 'string',
            description: 'Lucide icon name (from lucide.dev)',
        }),
        defineField({
            name: 'yearsOfExperience',
            title: 'Years of Experience',
            type: 'number',
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'category',
        },
    },
})
