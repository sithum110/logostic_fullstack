'use client';

import Link from 'next/link';
import {
    Clock,
    MapPin,
    Briefcase,
    User,
    Zap,
    ArrowRight,
    Truck,
    Globe,
    Building2,
    Users,
    LucideIcon
} from 'lucide-react';
import { SERVICES } from '@/data/siteData';

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
    'Clock': Clock,
    'MapPin': MapPin,
    'Briefcase': Briefcase,
    'User': User,
    'Zap': Zap,
    'Truck': Truck,
    'Globe': Globe,
    'Building2': Building2,
    'Users': Users,
};

export default function Services() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-primary mb-4">Our Logistics Services</h2>
                    <p className="text-muted text-lg">
                        Tailored solutions to meet your unique shipping requirements.
                    </p>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service) => {
                        const IconComponent = iconMap[service.iconName] || Truck; // Fallback to Truck

                        return (
                            <div
                                key={service.id}
                                className="group bg-white rounded-xl shadow-md hover:shadow-xl p-8 transition-all duration-300 transform hover:-translate-y-2 border-b-4 border-transparent hover:border-secondary"
                            >
                                {/* Icon */}
                                <div className="mb-6 inline-block p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                    <IconComponent className="w-12 h-12 text-accent" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-primary mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-muted leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                {/* Action */}
                                <Link
                                    href={`/services#${service.id}`}
                                    className="inline-flex items-center font-semibold text-primary group-hover:text-secondary transition-colors"
                                >
                                    Read More
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
