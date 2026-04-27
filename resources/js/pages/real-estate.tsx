'use client';

import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/real-estate/navbar';
import { Hero } from '@/components/real-estate/hero';
import { PropertyFilters } from '@/components/real-estate/property-filters';
import { PropertyGrid } from '@/components/real-estate/property-grid';
import { Footer } from '@/components/real-estate/footer';

export default function RealEstate() {
    return (
        <>
            <Head title="Estate - Find Your Dream Home" />

            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="min-h-screen bg-[#F8FAFC]">
                {/* Hero Section */}
                <Hero />

                {/* Property Filters */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
                    <PropertyFilters />
                </div>

                {/* Property Grid */}
                <PropertyGrid />

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-br from-[#0F172A] to-[#1E3A5F]">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Find Your Perfect Home?
                        </h2>
                        <p className="text-white/70 mb-8 max-w-2xl mx-auto">
                            Join thousands of happy homeowners who found their dream property with Estate.
                            Our expert team is here to guide you every step of the way.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold rounded-xl shadow-lg shadow-[#3B82F6]/30 transition-all">
                                Get Started Today
                            </button>
                            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all">
                                Schedule a Tour
                            </button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <Footer />
            </main>
        </>
    );
}