'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronDown, Building2, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

const propertyTypes = ['All Types', 'House', 'Apartment', 'Condo', 'Townhouse', 'Villa'];
const priceRanges = ['Any Price', '$0 - $500k', '$500k - $1M', '$1M - $2M', '$2M+'];

export function SearchBar() {
    const [location, setLocation] = useState('');
    const [propertyType, setPropertyType] = useState('All Types');
    const [priceRange, setPriceRange] = useState('Any Price');

    return (
        <motion.div
            className="w-full max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl shadow-[#0F172A]/10 p-2 md:p-3 border border-white/50">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-0 md:flex">
                    {/* Location */}
                    <div className="relative flex items-center md:flex-1 px-4 py-3 md:border-r border-gray-100">
                        <MapPin className="h-5 w-5 text-[#3B82F6] mr-3 shrink-0" />
                        <div className="flex-1 min-w-0">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Location</label>
                            <input
                                type="text"
                                placeholder="City, Neighborhood, ZIP"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full bg-transparent text-sm text-[#111827] placeholder-gray-400 focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Property Type */}
                    <div className="relative flex items-center md:flex-1 px-4 py-3 md:border-r border-gray-100">
                        <Building2 className="h-5 w-5 text-[#3B82F6] mr-3 shrink-0" />
                        <div className="flex-1 min-w-0">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Property Type</label>
                            <select
                                value={propertyType}
                                onChange={(e) => setPropertyType(e.target.value)}
                                className="w-full bg-transparent text-sm text-[#111827] focus:outline-none appearance-none cursor-pointer"
                            >
                                {propertyTypes.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                        <ChevronDown className="h-4 w-4 text-gray-400 ml-2 shrink-0" />
                    </div>

                    {/* Price Range */}
                    <div className="relative flex items-center md:flex-1 px-4 py-3 md:border-r border-gray-100">
                        <DollarSign className="h-5 w-5 text-[#3B82F6] shrink-0" />
                        <div className="flex-1 min-w-0">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Price Range</label>
                            <select
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                                className="w-full bg-transparent text-sm text-[#111827] focus:outline-none appearance-none cursor-pointer"
                            >
                                {priceRanges.map((range) => (
                                    <option key={range} value={range}>{range}</option>
                                ))}
                            </select>
                        </div>
                        <ChevronDown className="h-4 w-4 text-gray-400 ml-2 shrink-0" />
                    </div>

                    {/* Search Button */}
                    <div className="px-2 py-2 md:px-3">
                        <Button className="w-full h-full min-h-12 bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-[#3B82F6]/30 rounded-xl font-medium">
                            <Search className="h-5 w-5 mr-2" />
                            <span className="hidden sm:inline">Search Properties</span>
                            <span className="sm:hidden">Search</span>
                        </Button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}