'use client';

import Link from 'next/link';

import OrganicHeroImage from '@/components/ui/OrganicHeroImage';

export default function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-primary via-slate-900 to-primary text-white overflow-hidden min-h-[600px] flex items-center">
            {/* Background Animation */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

                <svg className="absolute w-full h-full opacity-30" preserveAspectRatio="none">
                    {/* Desktop Path */}
                    <path
                        d="M-100,200 Q400,400 800,150 T1600,300 Q2000,500 2400,200 T3200,400"
                        className="hidden md:block stroke-white/10 stroke-[3] fill-none stroke-dasharray-12"
                    />
                    {/* Mobile Path */}
                    <path
                        d="M-50,150 Q150,280 300,120 T800,220"
                        className="md:hidden stroke-white/10 stroke-[3] fill-none stroke-dasharray-12"
                    />
                </svg>


            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Column: Content */}
                    <div className="max-w-3xl">
                        <div className="space-y-8">
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                                Reliable Shipping <br />
                                <span className="text-slate-300">Solutions &</span> <br />
                                <span className="text-secondary">Logistics Excellence</span>
                            </h1>

                            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
                                Experience seamless transport solutions. We prioritize your needs and ensure timely deliveries across the globe with our dedicated fleet.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link
                                    href="/quote"
                                    className="bg-secondary hover:bg-red-600 text-white border-2 border-transparent px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-red-900/40 text-center"
                                >
                                    Get a Quote
                                </Link>
                                <Link
                                    href="/services"
                                    className="bg-white/5 hover:bg-white/10 text-white border-2 border-white/20 px-8 py-4 rounded-lg font-bold text-lg transition-all backdrop-blur-sm text-center"
                                >
                                    Our Services
                                </Link>
                            </div>

                            {/* Tracking Bar */}
                            <div className="bg-white p-2 rounded-xl shadow-2xl max-w-md mt-12 flex items-center">
                                <input
                                    type="text"
                                    placeholder="Enter Tracking ID"
                                    className="flex-grow px-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 font-medium"
                                />
                                <button className="bg-accent hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors shadow-md">
                                    Track
                                </button>
                            </div>
                            <p className="text-xs text-slate-400 pl-2">
                                Have a tracking number? Check your status instantly.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Organic Hero Image */}
                    <div className="hidden lg:flex justify-center items-center">
                        <OrganicHeroImage imageUrl="/hero-person.png" />
                    </div>
                </div>
            </div>
        </section>
    );
}
