'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/sanity/image';

interface GalleryItem {
    _id: string;
    title: string;
    type: 'image' | 'video';
    category: string;
    image?: any;
    video?: any;
}

interface GallerySectionProps {
    items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', 'Weddings', 'Corporate', 'Parties', 'Decor'];

    const filteredItems = activeCategory === 'All'
        ? items
        : items.filter(item => item.category === activeCategory);

    return (
        <section id="gallery" className="w-full py-12">
            <div className="container mx-auto px-4 mb-8 text-center">
                <h2
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                    style={{ color: 'var(--color-primary)' }}
                >
                    Our Portfolio
                </h2>
                <p className="text-gray-400 mb-8">Hover to explore our moments</p>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-sm uppercase tracking-wider transition-all duration-300 ${activeCategory === cat
                                ? 'bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Minimalist Masonry Layout */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 px-4 md:px-12 space-y-8">
                {filteredItems.map((item) => (
                    <div
                        key={item._id}
                        className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out hover:-translate-y-2"
                    >
                        {item.type === 'video' && item.video?.asset ? (
                            <video
                                src={item.video.asset.url}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto object-cover"
                            />
                        ) : item.image?.asset ? (
                            <Image
                                src={urlFor(item.image).width(800).height(600).url()}
                                alt={item.title || 'Event showcase'}
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        ) : null}

                        {/* Elegant Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-end p-6 opacity-0 group-hover:opacity-100">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-white font-serif italic text-lg tracking-wide">
                                    {item.category}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
