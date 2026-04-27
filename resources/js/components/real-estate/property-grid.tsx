'use client';

import { motion } from 'framer-motion';
import { PropertyCard, sampleProperties } from './property-card';
import { LayoutGrid, List } from 'lucide-react';
import { useState } from 'react';

export function PropertyGrid() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    return (
        <section className="py-16 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
                        Featured Properties
                    </h2>
                    <p className="text-[#6B7280] max-w-2xl mx-auto">
                        Explore our hand-picked selection of premium properties that match your lifestyle and preferences.
                    </p>
                </motion.div>

                {/* View Toggle */}
                <motion.div
                    className="flex justify-end mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="inline-flex items-center gap-1 p-1 bg-white rounded-xl shadow-sm">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2.5 rounded-lg transition-colors ${
                                viewMode === 'grid'
                                    ? 'bg-[#3B82F6] text-white'
                                    : 'text-[#6B7280] hover:bg-gray-100'
                            }`}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2.5 rounded-lg transition-colors ${
                                viewMode === 'list'
                                    ? 'bg-[#3B82F6] text-white'
                                    : 'text-[#6B7280] hover:bg-gray-100'
                            }`}
                        >
                            <List className="h-4 w-4" />
                        </button>
                    </div>
                </motion.div>

                {/* Grid */}
                <motion.div
                    className={`grid gap-6 ${
                        viewMode === 'grid'
                            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                            : 'grid-cols-1'
                    }`}
                    layout
                >
                    {sampleProperties.map((property, index) => (
                        <PropertyCard
                            key={property.id}
                            property={property}
                            index={index}
                        />
                    ))}
                </motion.div>

                {/* Load More */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <button className="px-8 py-3.5 bg-white hover:bg-[#3B82F6] text-[#111827] hover:text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-transparent">
                        Load More Properties
                    </button>
                </motion.div>
            </div>
        </section>
    );
}