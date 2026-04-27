'use client';

import { motion } from 'framer-motion';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

const locations = ['All Locations', 'Miami', 'Los Angeles', 'San Francisco', 'San Diego', 'Denver', 'Austin', 'Portland', 'Seattle'];
const propertyTypes = ['All Types', 'House', 'Apartment', 'Condo', 'Townhouse', 'Villa'];
const priceOptions = ['Any Price', 'Under $500K', '$500K - $1M', '$1M - $2M', '$2M+'];
const bedsOptions = ['Any', '1+', '2+', '3+', '4+', '5+'];

export function PropertyFilters() {
    return (
        <motion.div
            className="bg-white rounded-2xl shadow-lg shadow-[#0F172A]/5 p-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Filter Label */}
                <div className="flex items-center gap-2 text-[#111827] font-medium">
                    <SlidersHorizontal className="h-5 w-5 text-[#3B82F6]" />
                    <span>Filters</span>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-8 bg-gray-200" />

                {/* Filter Options */}
                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                    {/* Location */}
                    <div className="relative">
                        <select className="appearance-none bg-[#F8FAFC] hover:bg-gray-100 text-[#111827] text-sm font-medium px-4 py-2.5 pr-10 rounded-xl cursor-pointer transition-colors border border-gray-200">
                            {locations.map((loc) => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>

                    {/* Property Type */}
                    <div className="relative">
                        <select className="appearance-none bg-[#F8FAFC] hover:bg-gray-100 text-[#111827] text-sm font-medium px-4 py-2.5 pr-10 rounded-xl cursor-pointer transition-colors border border-gray-200">
                            {propertyTypes.map((type) => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>

                    {/* Price Range */}
                    <div className="relative">
                        <select className="appearance-none bg-[#F8FAFC] hover:bg-gray-100 text-[#111827] text-sm font-medium px-4 py-2.5 pr-10 rounded-xl cursor-pointer transition-colors border border-gray-200">
                            {priceOptions.map((price) => (
                                <option key={price} value={price}>{price}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>

                    {/* Beds */}
                    <div className="relative">
                        <select className="appearance-none bg-[#F8FAFC] hover:bg-gray-100 text-[#111827] text-sm font-medium px-4 py-2.5 pr-10 rounded-xl cursor-pointer transition-colors border border-gray-200">
                            {bedsOptions.map((beds) => (
                                <option key={beds} value={beds}>{beds === 'Any' ? 'Any Beds' : `${beds} Beds`}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                    </div>
                </div>

                {/* Results Count */}
                <div className="md:ml-auto">
                    <span className="text-sm text-[#6B7280]">Showing <span className="font-semibold text-[#111827]">24</span> properties</span>
                </div>
            </div>
        </motion.div>
    );
}