import { defineField, defineType } from 'sanity'

export const testimonial = defineType({
    name: 'testimonial',
    title: 'Testimonial',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Client Name',
            type: 'string',
        }),
        defineField({
            name: 'role',
            title: 'Role / Event Type',
            type: 'string',
        }),
        defineField({
            name: 'text',
            title: 'Testimonial Text',
            type: 'text',
        }),
    ],
})
