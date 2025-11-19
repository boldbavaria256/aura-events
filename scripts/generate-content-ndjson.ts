import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

// Data from original page.tsx
const founder = {
    _type: 'founder',
    name: "Nalumansi Donantus",
    role: "Founder & Creative Director",
    bio: "I founded AURA EVENTS with a simple yet profound mission: to turn fleeting moments into everlasting memories. We don't just plan events; we curate experiences that resonate with the soul.",
    imagePath: "/images/Founder.jpeg"
};

const services = [
    { title: 'Ushering', description: 'Professional, courteous staff to welcome and guide your guests with grace and elegance', img: '/images/10.jpeg' },
    { title: 'Decorating', description: 'Bespoke décor tailored to your theme, creating an atmosphere that captivates and inspires', img: '/images/15.jpeg' },
    { title: 'Event Management', description: 'Complete planning and execution services to ensure your event runs flawlessly from start to finish', img: '/images/20.jpeg' },
];

const testimonials = [
    { name: "Sarah & Michael", role: "Wedding", text: "AURA EVENTS transformed our wedding into a fairytale. Every detail was perfect." },
    { name: "James & Linda", role: "Anniversary", text: "The team's professionalism and creativity exceeded our expectations. Truly magical." },
    { name: "Kampala Tech Summit", role: "Corporate", text: "Seamless execution for our 500-person conference. Highly recommended." },
    { name: "David K.", role: "Birthday", text: "My 50th birthday was the talk of the town. Thank you for the stunning decor!" },
    { name: "Phoebe & Mark", role: "Engagement", text: "They captured our vision perfectly. The lighting and ambiance were breathtaking." },
    { name: "Nalubega Rose", role: "Baby Shower", text: "Elegant, stress-free, and beautiful. I couldn't have asked for a better team." },
    { name: "Global Ventures", role: "Gala Dinner", text: "A world-class experience. AURA EVENTS defines luxury and precision." }
];

const ndjsonLines: string[] = [];

// Process Founder
const founderAbsPath = path.resolve(process.cwd(), 'public', founder.imagePath.startsWith('/') ? founder.imagePath.slice(1) : founder.imagePath);
const founderFileUrl = pathToFileURL(founderAbsPath).toString();

ndjsonLines.push(JSON.stringify({
    _type: 'founder',
    name: founder.name,
    role: founder.role,
    bio: founder.bio,
    image: {
        _type: 'image',
        _sanityAsset: `image@${founderFileUrl}`
    }
}));

// Process Services
services.forEach(service => {
    const absPath = path.resolve(process.cwd(), 'public', service.img.startsWith('/') ? service.img.slice(1) : service.img);
    const fileUrl = pathToFileURL(absPath).toString();

    ndjsonLines.push(JSON.stringify({
        _type: 'service',
        title: service.title,
        description: service.description,
        image: {
            _type: 'image',
            _sanityAsset: `image@${fileUrl}`
        }
    }));
});

// Process Testimonials
testimonials.forEach(t => {
    ndjsonLines.push(JSON.stringify({
        _type: 'testimonial',
        name: t.name,
        role: t.role,
        text: t.text
    }));
});

fs.writeFileSync('content_migration.ndjson', ndjsonLines.join('\n'));
console.log('content_migration.ndjson created');
