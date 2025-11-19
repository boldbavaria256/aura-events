import { type SchemaTypeDefinition } from 'sanity'

import { gallery } from './gallery'
import { testimonial } from './testimonial'
import { service } from './service'
import { founder } from './founder'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [gallery, testimonial, service, founder],
}
