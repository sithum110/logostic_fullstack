'use client';

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Send, Linkedin, Facebook } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '@/data/siteData';
import Placeholder from '@/components/ui/Placeholder';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log('Message Sent:', formData);
        alert('Message Sent Successfully!');
        // Reset form
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen w-full bg-slate-50">
            <section className="relative w-full pt-32 pb-20 bg-slate-950 text-left">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-600">
                        LET'S TALK.
                    </h1>
                    <p className="text-2xl text-red-500 mt-4 font-light">We are ready when you are.</p>
                </div>
            </section>

            {/* Wrapper: pt-20 pb-20 adjusted */}
            <div className="max-w-7xl mx-auto pt-20 pb-20 px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Left Column: Contact Info */}
                    <div className="flex flex-col space-y-8">
                        {/* Header Removed (Replaced by Hero) */}

                        <div className="space-y-6">
                            {/* Address */}
                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                        Headquarters
                                    </p>
                                    <p className="text-xl font-medium text-slate-800">
                                        {COMPANY_INFO.address}
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                        Phone
                                    </p>
                                    <p className="text-xl font-medium text-slate-800">
                                        {COMPANY_INFO.phone}
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                        Email
                                    </p>
                                    <p className="text-xl font-medium text-slate-800">
                                        {COMPANY_INFO.email}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Connect Online Section */}
                        <div className="pt-2">
                            <h2 className="text-xl font-bold text-primary mb-4">Connect With Us</h2>
                            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                                Stay connected with Airdrop Logistics. Follow our professional journey on LinkedIn for industry news, or find our headquarters and reviews on Google.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* LinkedIn Card */}
                                <a
                                    href={SOCIAL_LINKS[0].url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-blue-600 transition-all duration-300 hover:shadow-lg"
                                >
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <Linkedin className="w-6 h-6" />
                                    </div>
                                    <span className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">Follow on LinkedIn</span>
                                </a>

                                {/* Facebook Card */}
                                <a
                                    href={SOCIAL_LINKS[1].url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-blue-700 transition-all duration-300 hover:shadow-lg"
                                >
                                    <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                                        <Facebook className="w-6 h-6" />
                                    </div>
                                    <span className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">Follow on Facebook</span>
                                </a>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="pt-4">
                            <div className="h-64 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                                <Placeholder text="Google Map Integration" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: General Message Form */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-slate-100">
                        <h2 className="text-2xl font-bold text-primary mb-6">
                            Send us a Message
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Jane Smith"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="jane@example.com"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-semibold text-slate-700">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Inquiry about services"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-lg flex items-center justify-center gap-2"
                            >
                                <span>Send Message</span>
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}
