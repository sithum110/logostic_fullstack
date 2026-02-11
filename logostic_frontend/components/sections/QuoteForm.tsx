'use client';

import { useState, FormEvent } from 'react';
import { CheckCircle, Truck } from 'lucide-react';
import { SERVICES } from '@/data/siteData';

export default function QuoteForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        serviceType: '',
        pickupCity: '',
        deliveryCity: '',
        weight: '',
        dimensions: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert('Quote Request Sent! (Simulation)');
        // Reset form or redirect logic could go here
    };

    const benefits = [
        'Transparent Pricing - No hidden fees',
        'Real-time Tracking & Updates',
        'Comprehensive Cargo Insurance Included',
    ];

    return (
        <section className="bg-primary py-20 lg:py-28 relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Truck className="w-64 h-64 text-white transform -scale-x-100" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

                    {/* Left Content */}
                    <div className="flex flex-col justify-center text-white">
                        <span className="text-secondary font-bold tracking-wider uppercase mb-2">
                            Get Started
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Request a Free Quote
                        </h2>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-lg">
                            Competitive pricing for all your shipping needs. Fill out the form and we will get back to you within 15 minutes.
                        </p>

                        <ul className="space-y-4">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-center space-x-3">
                                    <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                                    <span className="font-medium text-lg">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Form */}
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl lg:-mt-12 lg:-mb-12 relative z-20">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <h3 className="text-2xl font-bold text-primary mb-6 md:hidden">
                                Shipment Details
                            </h3>

                            {/* Row 1 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                        placeholder="John Doe"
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
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Row 2 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="serviceType" className="text-sm font-semibold text-slate-700">
                                        Service Type
                                    </label>
                                    <select
                                        id="serviceType"
                                        name="serviceType"
                                        required
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors bg-white"
                                    >
                                        <option value="" disabled>Select a service</option>
                                        {SERVICES.map((service) => (
                                            <option key={service.id} value={service.title}>
                                                {service.title}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Row 3 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="pickupCity" className="text-sm font-semibold text-slate-700">
                                        Pickup City
                                    </label>
                                    <input
                                        type="text"
                                        id="pickupCity"
                                        name="pickupCity"
                                        required
                                        value={formData.pickupCity}
                                        onChange={handleChange}
                                        placeholder="New York, NY"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="deliveryCity" className="text-sm font-semibold text-slate-700">
                                        Delivery City
                                    </label>
                                    <input
                                        type="text"
                                        id="deliveryCity"
                                        name="deliveryCity"
                                        required
                                        value={formData.deliveryCity}
                                        onChange={handleChange}
                                        placeholder="Los Angeles, CA"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Row 4 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="weight" className="text-sm font-semibold text-slate-700">
                                        Weight (kg)
                                    </label>
                                    <input
                                        type="number"
                                        id="weight"
                                        name="weight"
                                        value={formData.weight}
                                        onChange={handleChange}
                                        placeholder="100"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="dimensions" className="text-sm font-semibold text-slate-700">
                                        Dimensions (cm)
                                    </label>
                                    <input
                                        type="text"
                                        id="dimensions"
                                        name="dimensions"
                                        value={formData.dimensions}
                                        onChange={handleChange}
                                        placeholder="50x50x50"
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-secondary hover:bg-red-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 mt-4 text-lg"
                            >
                                Get My Estimate
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
