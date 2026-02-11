'use client';

import { useState, FormEvent, useRef } from 'react';
import { Upload, CheckCircle, DollarSign, Clock, Truck, MapPin, ArrowRight } from 'lucide-react';
import { DRIVER_BENEFITS, HIRING_PROCESS, OPEN_POSITIONS } from '@/data/siteData';

export default function ApplyPage() {
    const [selectedJob, setSelectedJob] = useState('');
    const formRef = useRef<HTMLDivElement>(null);

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        experience: '',
        cdlClass: 'Class A',
    });

    const scrollToForm = (jobTitle?: string) => {
        if (jobTitle) setSelectedJob(jobTitle);
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log('Application Submitted:', { job: selectedJob, ...formData });
        alert('Application Submitted Successfully!');
    };

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'DollarSign': return <DollarSign className="w-8 h-8 md:w-10 md:h-10 text-red-600" />;
            case 'Clock': return <Clock className="w-8 h-8 md:w-10 md:h-10 text-red-600" />;
            case 'Truck': return <Truck className="w-8 h-8 md:w-10 md:h-10 text-red-600" />;
            default: return <Truck className="w-8 h-8 md:w-10 md:h-10 text-red-600" />;
        }
    };

    return (
        <div className="min-h-screen w-full bg-slate-50">
            {/* 1. Hero Section - Replaced with PageHero */}
            <section className="relative w-full py-32 bg-slate-900 flex items-center">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                    <div className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/20 rounded-full text-red-500 text-xs font-bold tracking-widest uppercase mb-6">
                        Now Hiring
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                        DRIVE FOR <br /> <span className="text-white">AIRDROP.</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-xl text-left">
                        High pay. Flexible shifts. Modern fleet. Join the logistics team that puts drivers first.
                    </p>
                </div>
            </section>

            {/* 2. Benefits Grid */}
            <div className="py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex flex-col items-start text-left mb-16">
                        <span className="text-red-600 font-bold tracking-wider uppercase">Why Airdrop?</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Built for Drivers</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {DRIVER_BENEFITS.map((benefit, index) => (
                            <div key={index} className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 group text-left">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {getIcon(benefit.icon)}
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. Open Positions */}
            <div className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">Available Positions</h2>
                            <p className="text-slate-600 mt-2 text-lg">Find the role that fits your lifestyle.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {OPEN_POSITIONS.map((job) => (
                            <div key={job.id} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-primary mb-2 line-clamp-1">{job.title}</h3>
                                    <div className="flex items-center text-slate-500 text-sm">
                                        <MapPin className="w-4 h-4 mr-1 text-red-500" />
                                        {job.location}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">{job.type}</span>
                                    <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">{job.salary}</span>
                                </div>
                                <button
                                    onClick={() => scrollToForm(job.title)}
                                    className="mt-auto w-full group flex items-center justify-center space-x-2 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                                >
                                    <span>Apply Now</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 4. Hiring Roadmap */}
            <div className="py-20 bg-white border-y border-slate-100">
                <div className="container mx-auto px-4 sm:px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16">Your Road to Airdrop</h2>
                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-slate-100 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                            {HIRING_PROCESS.map((step, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-24 h-24 bg-white border-4 border-slate-100 text-slate-300 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 group-hover:border-red-500 group-hover:text-red-600 transition-colors duration-300">
                                        {step.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                                    <p className="text-slate-600">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 5. Application Form Area */}
            <div ref={formRef} className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">

                        {/* Left: Requirements & Info */}
                        <div className="lg:w-2/5 bg-primary text-white p-10 lg:p-14 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold mb-6">Start Your Application</h3>
                                <p className="text-slate-300 mb-8 leading-relaxed">
                                    Ready to get behind the wheel? Review the requirements below and fill out the form to get started.
                                </p>
                                <div className="space-y-4 mb-10">
                                    {['Valid Driver\'s License', 'Clean Driving Record', 'Work Authorization', 'Professional Attitude'].map((req, i) => (
                                        <div key={i} className="flex items-center space-x-3">
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                                                <CheckCircle className="w-4 h-4" />
                                            </div>
                                            <span className="font-medium">{req}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Decorative Elements */}
                            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-red-600 rounded-full blur-3xl opacity-20"></div>
                            <div className="absolute top-20 -left-20 w-40 h-40 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
                        </div>

                        {/* Right: The Form */}
                        <div className="lg:w-3/5 p-10 lg:p-14">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="position" className="text-sm font-bold text-slate-700 uppercase tracking-wider">Position Applied For</label>
                                    <select
                                        id="position"
                                        value={selectedJob}
                                        onChange={(e) => setSelectedJob(e.target.value)}
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all bg-slate-50 font-medium"
                                    >
                                        <option value="" disabled>Select a position...</option>
                                        {OPEN_POSITIONS.map((job) => (
                                            <option key={job.id} value={job.title}>
                                                {job.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                                        <input
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Phone</label>
                                        <input
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Experience (Years)</label>
                                        <input
                                            type="number"
                                            name="experience"
                                            value={formData.experience}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors"
                                            placeholder="e.g. 5"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">CDL Class</label>
                                        <select
                                            name="cdlClass"
                                            value={formData.cdlClass}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-colors bg-white"
                                        >
                                            <option>Class A</option>
                                            <option>Class B</option>
                                            <option>Class C (Standard)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                                        <Upload className="w-8 h-8 text-slate-400 group-hover:text-slate-600 mx-auto mb-2" />
                                        <span className="text-sm font-medium text-slate-600">Upload Resume / Abstract</span>
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-lg">
                                    Submit Application
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
