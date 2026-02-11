import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/siteData';

export default function HomeNews() {
    // Only take the first 3 items
    const latestNews = BLOG_POSTS.slice(0, 3);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">
                        News & Insights
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Stay updated with the latest trends in logistics and supply chain management.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {latestNews.map((post) => (
                        <div key={post.id} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 flex flex-col h-full">
                            {/* Image */}
                            <div className="relative h-48 w-full bg-slate-200 overflow-hidden">
                                {/* Placeholder Image */}

                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Body */}
                            <div className="p-6 flex flex-col flex-1">
                                {/* Meta */}
                                <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">
                                    <span className={`
                                        ${post.category === 'Guides' ? 'text-green-600' :
                                            post.category === 'Industry News' ? 'text-blue-600' : 'text-purple-600'}
                                    `}>
                                        {post.category}
                                    </span>
                                    <span>{post.date}</span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-[#0f172a] mb-3 line-clamp-2 group-hover:text-red-600 transition-colors">
                                    {post.title}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">
                                    {post.excerpt}
                                </p>

                                {/* Link */}
                                <div className="mt-auto pt-4 border-t border-slate-50">
                                    <span className="inline-flex items-center text-sm font-bold text-red-600 group-hover:text-red-700 transition-colors">
                                        Read Article <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Link */}
                <div className="text-center">
                    <Link
                        href="/resources"
                        className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#0f172a] text-[#0f172a] font-bold rounded-lg hover:bg-[#0f172a] hover:text-white transition-all duration-300"
                    >
                        View All Resources
                    </Link>
                </div>
            </div>
        </section>
    );
}
