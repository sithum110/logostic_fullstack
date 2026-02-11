'use client';

import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/siteData';

export default function Testimonials() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                        Trusted by Businesses Across Canada
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        See what our partners have to say about our service.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 flex flex-col h-full"
                        >
                            {/* Top Element: Quote Icon */}
                            <Quote className="w-10 h-10 text-slate-300 mb-6" />

                            {/* Stars */}
                            <div className="flex space-x-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                                    />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-slate-600 leading-relaxed italic mb-8 flex-grow">
                                "{testimonial.content}"
                            </p>

                            {/* Footer */}
                            <div className="pt-6 border-t border-slate-100">
                                <h4 className="font-bold text-primary text-lg">
                                    {testimonial.name}
                                </h4>
                                <p className="text-sm font-semibold text-secondary mt-1">
                                    {testimonial.company}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
