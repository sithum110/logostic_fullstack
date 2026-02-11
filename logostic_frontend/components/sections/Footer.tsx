import Link from 'next/link';
import { Phone, Mail, MapPin, Linkedin, Facebook } from 'lucide-react';
import { COMPANY_INFO, SERVICES, SOCIAL_LINKS } from '@/data/siteData';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-slate-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center text-2xl font-bold">
                            <span className="text-secondary">Airdrop</span>
                            <span className="ml-1 text-white">Logistics</span>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs text-slate-400">
                            {COMPANY_INFO.tagline}
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {SOCIAL_LINKS.map((link) => {
                                const Icon = link.iconName === 'Linkedin' ? Linkedin : Facebook;
                                return (
                                    <a
                                        key={link.platform}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-slate-800 p-2 rounded-full text-slate-400 hover:text-white hover:bg-secondary transition-all duration-300"
                                        aria-label={`Follow us on ${link.platform}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
                        <ul className="space-y-3">
                            {SERVICES.slice(0, 5).map((service) => (
                                <li key={service.id}>
                                    <Link
                                        href={`/services#${service.id}`}
                                        className="text-slate-400 hover:text-white transition-colors text-sm"
                                    >
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <Phone className="h-5 w-5 text-secondary mr-3 mt-0.5 shrink-0" />
                                <span className="text-sm">{COMPANY_INFO.phone}</span>
                            </li>
                            <li className="flex items-start">
                                <Mail className="h-5 w-5 text-secondary mr-3 mt-0.5 shrink-0" />
                                <span className="text-sm">{COMPANY_INFO.email}</span>
                            </li>
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 text-secondary mr-3 mt-0.5 shrink-0" />
                                <span className="text-sm">{COMPANY_INFO.address}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Newsletter</h3>
                        <p className="text-sm text-slate-400 mb-4">
                            Subscribe to get the latest logistics updates and news.
                        </p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary text-white placeholder-slate-500 text-sm"
                            />
                            <button
                                type="submit"
                                className="w-full bg-secondary hover:bg-red-600 text-white font-medium py-2.5 rounded-md transition-colors text-sm"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
                    <p>© {currentYear} Airdrop Logistics. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
