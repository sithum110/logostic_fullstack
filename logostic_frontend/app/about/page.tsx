import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Leaf, CheckCircle } from 'lucide-react';
import Placeholder from '@/components/ui/Placeholder';
import { MILESTONES } from '@/data/siteData';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <section className="relative w-full py-32 bg-slate-900 overflow-hidden">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-slate-800 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-900 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative max-w-7xl mx-auto px-6 z-10 flex flex-col items-start text-left">
                    <div className="max-w-3xl">
                        <span className="text-red-500 font-bold tracking-wider uppercase text-sm">About Us</span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mt-4 mb-6 leading-tight">
                            Moving the World, <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">One Box at a Time.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl border-l-4 border-red-600 pl-6">
                            From humble beginnings to a nationwide fleet, our story is driven by a promise of reliability.
                        </p>
                    </div>
                </div>
            </section>

            {/* Wrapper: pt-20 pb-20 (adjusted for Hero) */}
            <div className="pt-20 pb-20">

                {/* Section 1: Removed Old Mission Hero */
                /* Removed old section completely */}

                {/* Section 2: What Sets Us Apart (2-Column Grid) */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                        {/* Left Column: Our Team */}
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-slate-900 border-l-4 border-red-600 pl-4">
                                Our Team
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Our expert team is constantly evolving to meet the needs of the logistics industry. We hire for energy, determination, and alignment with our core values of integrity and empathy. We believe that a strong internal culture translates directly to superior service for our clients.
                            </p>
                        </div>

                        {/* Right Column: Our Story */}
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-slate-900 border-l-4 border-blue-600 pl-4">
                                Our Story
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Founded with a vision to elevate standards, we offer industry-leading wages to our drivers and seamless service to our clients. We believe that happy drivers mean happy customers. By investing in our people, we ensure that every package is handled with care and delivered with a smile.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 3: The Timeline (Vertical Layout) */}
                <section className="bg-slate-50 py-20 mb-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900">Our History of Growth</h2>
                        </div>

                        <div className="relative max-w-3xl mx-auto">
                            {/* Central Vertical Line */}
                            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-slate-200 -ml-0.5 md:ml-0"></div>

                            <div className="space-y-12">
                                {MILESTONES.map((milestone, index) => (
                                    <div key={index} className={`relative flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                        }`}>
                                        {/* Year (One Side) */}
                                        <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-8 md:pl-0`}>
                                            <div className="text-4xl font-bold text-slate-900">{milestone.year}</div>
                                        </div>

                                        {/* Dot (Center) */}
                                        <div className="absolute left-0.5 md:left-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow -ml-[5px] md:-ml-2 mt-1.5 md:mt-0"></div>

                                        {/* Description (Other Side) */}
                                        <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                                            <p className="text-lg text-slate-600 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Committed to Excellence */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold text-slate-900">
                                Committed to Excellence
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Dynamic growth is only part of our story. We are committed to continuous improvement to ensure your packages are delivered securely and on time. We leverage data-driven insights to optimize every route and reduce inefficiencies.
                            </p>

                            {/* Sustainability Note */}
                            <div className="inline-flex items-center p-4 bg-green-50 rounded-xl border border-green-100">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                    <Leaf className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900">Eco-Friendly Initiatives</div>
                                    <div className="text-sm text-slate-600">Active Carbon Footprint Reduction</div>
                                </div>
                            </div>
                        </div>
                        {/* Image */}
                        <div className="h-64 lg:h-80 w-full rounded-2xl overflow-hidden shadow-lg">
                            <Placeholder text="Excellence in Logistics" />
                        </div>
                    </div>
                </section>

                {/* Section 5: Final CTA */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
                    <div className="max-w-4xl mx-auto bg-[#0f172a] rounded-3xl p-12 shadow-2xl text-white">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Discover How Easy Shipping Can Be.
                        </h2>
                        <div className="flex justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-105"
                            >
                                <span>Get a Quote</span>
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
