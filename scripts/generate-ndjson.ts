import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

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

const ndjson = galleryItems.map(item => {
    const relativePath = item.src.startsWith('/') ? item.src.slice(1) : item.src
    const absPath = path.resolve(process.cwd(), 'public', relativePath)
    const fileUrl = pathToFileURL(absPath).toString()

    const doc: any = {
        _type: 'gallery',
        title: path.basename(item.src),
        type: item.type,
        category: item.category,
    }

    if (item.type === 'image') {
        doc.image = {
            _type: 'image',
            _sanityAsset: `image@${fileUrl}`
        }
    } else if (item.type === 'video') {
        doc.video = {
            _type: 'file',
            _sanityAsset: `file@${fileUrl}`
        }
    }

    return JSON.stringify(doc)
}).join('\n')

fs.writeFileSync('migration.ndjson', ndjson)
console.log('migration.ndjson created')
