import { createClient } from '@sanity/client'
import fs from 'fs'
import path from 'path'

// Recreate the gallery items list
const galleryItems = [
    { type: 'video', src: '/images/30.mp4', category: 'Weddings' },
    { type: 'video', src: '/images/31.mp4', category: 'Corporate' },
    { type: 'image', src: '/images/1.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/2.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/3.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/4.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/5.jpeg', category: 'Corporate' },
    { type: 'image', src: '/images/6.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/7.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/8.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/9.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/10.jpeg', category: 'Corporate' },
    { type: 'image', src: '/images/11.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/12.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/13.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/14.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/15.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/16.jpeg', category: 'Corporate' },
    { type: 'image', src: '/images/17.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/18.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/19.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/20.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/21.jpeg', category: 'Corporate' },
    { type: 'image', src: '/images/22.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/23.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/24.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/25.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/26.jpeg', category: 'Corporate' },
    { type: 'image', src: '/images/27.jpeg', category: 'Parties' },
    { type: 'image', src: '/images/29.jpeg', category: 'Weddings' },
    { type: 'image', src: '/images/32.jpeg', category: 'Decor' },
    { type: 'image', src: '/images/33.jpeg', category: 'Corporate' },
];

const client = createClient({
    projectId: '1u4o2o1r',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
    token: process.env.SANITY_AUTH_TOKEN,
})

async function migrate() {
    console.log('Starting migration...')

    for (const item of galleryItems) {
        const relativePath = item.src.startsWith('/') ? item.src.slice(1) : item.src
        const filePath = path.join(process.cwd(), 'public', relativePath)

        if (!fs.existsSync(filePath)) {
            console.error(`File not found: ${filePath}`)
            continue
        }

        console.log(`Uploading ${item.src}...`)

        try {
            const fileBuffer = fs.readFileSync(filePath)
            const assetType = item.type === 'video' ? 'file' : 'image'

            // Upload asset
            const asset = await client.assets.upload(assetType, fileBuffer, {
                filename: path.basename(item.src)
            })

            // Create document
            const doc = {
                _type: 'gallery',
                title: path.basename(item.src),
                type: item.type,
                category: item.category,
                ...(item.type === 'image' && {
                    image: {
                        _type: 'image',
                        asset: {
                            _type: 'reference',
                            _ref: asset._id
                        }
                    }
                }),
                ...(item.type === 'video' && {
                    video: {
                        _type: 'file',
                        asset: {
                            _type: 'reference',
                            _ref: asset._id
                        }
                    }
                })
            }

            await client.create(doc)
            console.log(`Created document for ${item.src}`)

        } catch (err) {
            console.error(`Failed to migrate ${item.src}:`, JSON.stringify(err, null, 2))
        }
    }

    console.log('Migration complete!')
}

migrate()
