'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BLOG_POSTS } from '@/data/siteData';
import { FileText, BarChart, BookOpen, Search, ArrowRight } from 'lucide-react';

export default function ResourcesPage() {
    const [query, setQuery] = useState('');

    const filteredPosts = BLOG_POSTS.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50">
            <section className="relative w-full py-28 bg-slate-950 flex flex-col justify-center overflow-hidden border-b border-slate-800">
                {/* Background Glow (Blue) */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900 blur-[120px] opacity-20 rounded-full"></div>

                <div className="relative z-10 px-6 max-w-7xl mx-auto w-full flex flex-col items-start text-left">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight max-w-5xl">
                        Knowledge <span className="text-blue-500">Hub.</span>
                    </h1>
                    <p className="text-lg text-slate-300 mb-8 max-w-3xl border-l-4 border-blue-500 pl-6">
                        Guides, news, and expert tips to help you ship smarter. Stay ahead with our latest logistics insights.
                    </p>

                    {/* Search Bar - Functional */}
                    <div className="bg-slate-900/80 backdrop-blur-sm p-2 rounded-xl flex items-center border border-slate-700 shadow-2xl w-full max-w-lg">
                        <div className="p-3 text-slate-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="bg-transparent w-full text-white focus:outline-none p-2 placeholder:text-slate-500"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* Blog Grid - Added extra gap with pt-32 */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
                {filteredPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post) => (
                            <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
                                {/* Image Container */}
                                <div className="relative h-48 w-full bg-slate-200">
                                    {/* Placeholder Image since valid URLs aren't provided yet. In real app, remove `bg-slate-200` */}
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* Fallback visual for demo */}


                                    {/* Category Badge */}
                                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md
                                    ${post.category === 'Guides' ? 'bg-green-500' :
                                            post.category === 'Industry News' ? 'bg-blue-500' : 'bg-purple-500'}`}
                                    >
                                        {post.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="text-sm text-slate-500 mb-3">{post.date}</div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-red-500 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-slate-600 mb-6 flex-1 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-slate-100">
                                        <a href="#" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                                            Read More <ArrowRight className="ml-1 w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-medium text-slate-900">No articles found matching your search.</h3>
                        <p className="text-slate-500 mt-2">Try adjusting your search terms.</p>
                    </div>
                )}
            </div>

            {/* Useful Tools Banner */}
            <div className="bg-[#0f172a] py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between">
                        <div className="mb-8 lg:mb-0 text-center lg:text-left">
                            <h2 className="text-3xl font-bold text-white mb-2">Useful Logistics Tools</h2>
                            <p className="text-slate-400">Quick access to essential resources for your shipping needs.</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <a href="#" className="flex items-center p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors border border-white/10 group">
                                <FileText className="w-8 h-8 text-blue-400 mr-4 group-hover:scale-110 transition-transform" />
                                <div className="text-left">
                                    <div className="text-white font-semibold">Shipping Forms</div>
                                    <div className="text-xs text-slate-400">Download PDF templates</div>
                                </div>
                            </a>

                            <a href="#" className="flex items-center p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors border border-white/10 group">
                                <BarChart className="w-8 h-8 text-green-400 mr-4 group-hover:scale-110 transition-transform" />
                                <div className="text-left">
                                    <div className="text-white font-semibold">Fuel Surcharges</div>
                                    <div className="text-xs text-slate-400">Current weekly rates</div>
                                </div>
                            </a>

                            <a href="#" className="flex items-center p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors border border-white/10 group">
                                <BookOpen className="w-8 h-8 text-purple-400 mr-4 group-hover:scale-110 transition-transform" />
                                <div className="text-left">
                                    <div className="text-white font-semibold">Glossary</div>
                                    <div className="text-xs text-slate-400">Logistics terms defined</div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
