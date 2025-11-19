import { defineField, defineType } from 'sanity'

export const gallery = defineType({
    name: 'gallery',
    title: 'Gallery',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Image', value: 'image' },
                    { title: 'Video', value: 'video' },
                ],
            },
            initialValue: 'image',
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            hidden: ({ document }) => document?.type !== 'image',
        }),
        defineField({
            name: 'video',
            title: 'Video File',
            type: 'file',
            hidden: ({ document }) => document?.type !== 'video',
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Weddings', value: 'Weddings' },
                    { title: 'Corporate', value: 'Corporate' },
                    { title: 'Parties', value: 'Parties' },
                    { title: 'Decor', value: 'Decor' },
                ],
            },
        }),
    ],
})
