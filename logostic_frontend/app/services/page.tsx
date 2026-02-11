import Link from 'next/link';
import {
    Clock,
    MapPin,
    Building2,
    Users,
    Zap,
    CheckCircle,
    Shield,
    Headset,
    ArrowRight
} from 'lucide-react';
import { SERVICES } from '@/data/siteData';
import Placeholder from '@/components/ui/Placeholder';

const ICON_MAP: Record<string, React.ElementType> = {
    Clock,
    MapPin,
    Building2,
    Users,
    Zap,
};

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-white">
            <section className="relative w-full py-28 bg-slate-950 flex flex-col justify-center overflow-hidden">
                {/* Move Glow to Left */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900 blur-[120px] opacity-20 rounded-full"></div>

                <div className="relative z-10 px-6 max-w-7xl mx-auto w-full flex flex-col items-start text-left">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight max-w-4xl">
                        Logistics Solutions <br /> Engineered for <span className="text-red-600">Speed.</span>
                    </h1>
                    <p className="text-lg text-slate-300 mb-8 max-w-2xl border-l-4 border-red-600 pl-6">
                        Whether it's same-day courier or dedicated freight, we have the infrastructure to handle it.
                    </p>
                    {/* Badges: Left Aligned */}
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-400">
                        <span className="px-4 py-2 bg-slate-900 rounded-full border border-slate-800">🚀 Same Day Delivery</span>
                        <span className="px-4 py-2 bg-slate-900 rounded-full border border-slate-800">🛡️ Cargo Insurance</span>
                        <span className="px-4 py-2 bg-slate-900 rounded-full border border-slate-800">📍 Real-Time Tracking</span>
                    </div>
                </div>
            </section>
            {/* Wrapper: pt-20 pb-20 adjusted */}
            <div className="pt-20 pb-20">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

                    {/* 1. Hero Section Removed - Replaced by PageHero */}

                    {/* 2. Services List (Vertical Layout) */}
                    <section className="max-w-4xl mx-auto space-y-12">
                        {SERVICES.map((service) => {
                            const Icon = ICON_MAP[service.iconName] || Clock;

                            return (
                                <div
                                    key={service.id}
                                    className="flex flex-col md:flex-row gap-8 items-start p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300 border border-transparent hover:border-slate-100"
                                >
                                    {/* Icon Column */}
                                    <div className="flex-shrink-0">
                                        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 shadow-sm">
                                            <Icon className="w-8 h-8" />
                                        </div>
                                    </div>

                                    {/* Content Column */}
                                    <div className="flex-grow space-y-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                                {service.title}
                                            </h3>
                                            <p className="text-lg text-slate-600 leading-relaxed">
                                                {service.description}
                                            </p>
                                        </div>

                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center text-red-600 font-semibold hover:text-red-700 group"
                                        >
                                            Get Started
                                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </section>

                </div>

                {/* 3. Delivering Happiness Section */}
                <section className="bg-blue-50 py-20 mt-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                                Why Our Customers Stay With Us
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Stat 1 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm text-center space-y-4">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
                                    <CheckCircle className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">98% On-Time Rate</h3>
                                <p className="text-slate-600">
                                    We value your time above all else.
                                </p>
                            </div>

                            {/* Stat 2 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm text-center space-y-4">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-600">
                                    <Shield className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Damage-Free Guarantee</h3>
                                <p className="text-slate-600">
                                    Your goods are handled with extreme care.
                                </p>
                            </div>

                            {/* Stat 3 */}
                            <div className="bg-white p-8 rounded-xl shadow-sm text-center space-y-4">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto text-purple-600">
                                    <Headset className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Real-Time Support</h3>
                                <p className="text-slate-600">
                                    Speak to a human, not a robot, 24/7.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
