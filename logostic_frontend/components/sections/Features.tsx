'use client';

import {
    Globe,
    CheckCircle,
    Headphones,
    LucideIcon
} from 'lucide-react';
import Image from 'next/image';
import { STATS } from '@/data/siteData';
import Placeholder from '@/components/ui/Placeholder';

// Icon mapping for stats
const iconMap: Record<string, LucideIcon> = {
    'Globe': Globe,
    'CheckCircle': CheckCircle,
    'Headphones': Headphones,
};

export default function Features() {
    return (
        <section className="bg-white py-20 border-t border-slate-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Side: Content */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                            Why Choose Airdrop Logistics?
                        </h2>
                        <p className="text-muted text-lg leading-relaxed mb-10">
                            We provide tailored solutions that ensure you receive the best possible support.
                            Experience seamless logistics where we prioritize your satisfaction.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-8">
                            {STATS.map((stat, index) => {
                                const IconComponent = stat.iconName ? iconMap[stat.iconName] : Globe;

                                return (
                                    <div key={index} className="flex flex-col items-start">
                                        <div className="mb-3 p-3 bg-red-50 rounded-lg">
                                            <IconComponent className="w-8 h-8 text-secondary" />
                                        </div>
                                        <h3 className="text-xl font-bold text-primary">
                                            {stat.value || stat.label}
                                        </h3>
                                        <p className="text-sm text-muted font-medium">
                                            {stat.value ? stat.label : ''}
                                            {!stat.value && stat.label /* Fallback if no specific value prop */}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side: Visual */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-lg h-96 min-h-[400px] ">
                            <Image
                                src="/fleet.jpg"
                                alt="Airdrop Logistics Fleet and Driver"
                                fill
                                className="object-cover "
                            />
                        </div>

                        {/* Float Badge */}
                        <div className="absolute -bottom-6 -left-6 md:left-6 md:-bottom-10 bg-white p-6 rounded-lg shadow-xl border border-slate-100 max-w-xs z-10">
                            <div className="flex items-center gap-4">
                                <div className="bg-secondary/10 p-3 rounded-full">
                                    <Globe className="w-8 h-8 text-secondary" />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-secondary">10+</p>
                                    <p className="text-sm font-bold text-primary uppercase tracking-wide">
                                        Years of Experience
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
