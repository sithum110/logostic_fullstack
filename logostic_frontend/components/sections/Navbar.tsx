'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/siteData';
import { cn } from '@/lib/utils';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="Airdrop Logistics Logo"
                            width={200}
                            height={66}
                            priority
                            className="h-12 w-auto md:h-14 transition-transform hover:scale-105 duration-200"
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-10">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className={`text-sm font-bold uppercase tracking-wider transition-colors duration-200 
                                    ${pathname === link.href
                                        ? 'text-red-600 border-b-4 border-red-600 pb-1'  // Active State
                                        : 'text-slate-900 hover:text-red-600'            // Inactive State
                                    }
                                `}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/quote"
                            className="bg-secondary hover:bg-red-600 text-white px-7 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:-translate-y-0.5"
                        >
                            Get a Quote
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-primary p-2"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-7 w-7" />
                            ) : (
                                <Menu className="h-7 w-7" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer */}
            <div
                className={cn(
                    'md:hidden absolute top-20 left-0 w-full bg-white/90 backdrop-blur-md shadow-lg border-t border-slate-100 transition-all duration-300 ease-in-out overflow-hidden',
                    isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                )}
            >
                <div className="flex flex-col space-y-4 p-6">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`font-bold text-xl transition-colors
                                ${pathname === link.href ? 'text-red-600' : 'text-primary hover:text-accent'}
                            `}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/quote"
                        className="bg-secondary text-white text-center py-3 rounded-full font-semibold hover:bg-red-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Get a Quote
                    </Link>
                </div>
            </div>
        </nav>
    );
}
