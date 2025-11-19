'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out ${scrolled ? 'py-4' : 'py-8'
                }`}
        >
            {/* Static Logo - Always Top Left */}
            <div className="absolute top-4 left-4 md:top-6 md:left-10 z-50 w-8 h-8 md:w-10 md:h-10">
                <Image
                    src="/logo.svg"
                    alt="AEP Logo"
                    fill
                    className="object-contain"
                />
            </div>

            <div className={`container mx-auto px-6 transition-all duration-700 ease-in-out ${scrolled ? 'max-w-full px-4 md:px-8' : 'max-w-4xl'
                }`}>
                <div
                    className={`flex items-center transition-all duration-700 ease-in-out ${scrolled
                        ? 'justify-start pl-12 md:pl-24'
                        : 'justify-center bg-transparent px-0 py-0'
                        }`}
                >
                    <div className={`font-bold tracking-widest uppercase transition-all duration-700 ease-in-out ${scrolled ? 'text-xl md:text-2xl' : 'text-3xl md:text-5xl'
                        }`} style={{ fontFamily: 'var(--font-heading)' }}>
                        <span className="text-white">AURA EVENT</span>
                        <span style={{ color: 'var(--color-primary)', marginLeft: '8px' }}>PLANNERS</span>
                    </div>
                </div>
            </div>
        </nav>
    );
}
