import { defineField, defineType } from 'sanity'

export const founder = defineType({
    name: 'founder',
    title: 'Founder',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'string',
        }),
        defineField({
            name: 'image',
            title: 'Portrait',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'bio',
            title: 'Bio / Quote',
            type: 'text',
        }),
    ],
})
