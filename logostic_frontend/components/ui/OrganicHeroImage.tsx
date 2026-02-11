'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface OrganicHeroImageProps {
    imageUrl: string;
}

export default function OrganicHeroImage({ imageUrl }: OrganicHeroImageProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            // Calculate position relative to window center for better parallax effect
            setMousePosition({
                x: event.clientX - window.innerWidth / 2,
                y: event.clientY - window.innerHeight / 2,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="relative w-full max-w-[500px] h-[500px] flex items-end justify-center mx-auto">

            {/* 1. Orbit Ring (Behind Blob) */}
            <div className="absolute bottom-0 w-full h-[80%] z-0 flex items-center justify-center">
                <div className="w-[120%] h-[120%] animate-spin-[20s_linear_infinite] opacity-20 hidden sm:block">
                    <svg viewBox="0 0 500 500" className="w-full h-full">
                        <circle cx="250" cy="250" r="240" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 10" className="text-white" />
                    </svg>
                </div>
            </div>

            {/* 2. Blob Background */}
            <div
                className="absolute bottom-0  w-full h-[85%] bg-gradient-to-br from-orange-200 to-red-300 z-0 overflow-hidden shadow-inner"
                style={{
                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'
                }}
            >
                {/* Optional: Inner gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-300 opacity-50"></div>
            </div>

            {/* 3. Floating Orbs */}
            {/* Orb 1: Large Orange (Top Right) */}
            <div
                className="absolute top-[5%] -right-4 z-20 transition-transform duration-200 ease-out"
                style={{
                    transform: `translate(${mousePosition.x / -20}px, ${mousePosition.y / -20}px)`
                }}
            >
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-orange-400 to-red-500 shadow-xl opacity-90 backdrop-blur-sm animate-float"></div>
            </div>

            {/* Orb 2: Small White (Bottom Left) */}
            <div
                className="absolute bottom-8 left-0 sm:left-4 z-20 transition-transform duration-200 ease-out"
                style={{
                    transform: `translate(${mousePosition.x / -10}px, ${mousePosition.y / -10}px)`
                }}
            >
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-white to-slate-200 shadow-lg opacity-80 backdrop-blur-sm animate-float-delayed"></div>
            </div>

            {/* Orb 3: Tiny Orange (Top Left - Far) */}
            <div
                className="absolute top-[15%] -left-6 z-20 transition-transform duration-200 ease-out"
                style={{
                    transform: `translate(${mousePosition.x / -15}px, ${mousePosition.y / -15}px)`
                }}
            >
                <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-orange-300 to-orange-500 shadow-md animate-float" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* 4. Main Image (Person/Logo) - Pop Out! */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-full h-[110%] pointer-events-none"
                style={{
                    maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 94%, transparent 100%)'
                }}
            >
                <Image
                    src={imageUrl}
                    alt="Hero Visual"
                    fill
                    className="object-contain object-bottom"
                    priority
                />
            </div>

        </div>
    );
}
