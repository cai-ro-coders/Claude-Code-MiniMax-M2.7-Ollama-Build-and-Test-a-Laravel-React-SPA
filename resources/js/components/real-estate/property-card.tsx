'use client';

import { motion } from 'framer-motion';
import { Heart, Bed, Bath, Square, MapPin } from 'lucide-react';

interface Property {
    id: number;
    image: string;
    price: number;
    address: string;
    city: string;
    beds: number;
    baths: number;
    sqft: number;
    type: string;
    featured?: boolean;
}

interface PropertyCardProps {
    property: Property;
    index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
    const formatPrice = (price: number) => {
        if (price >= 1000000) {
            return `$${(price / 1000000).toFixed(1)}M`;
        }
        return `$${(price / 1000).toFixed(0)}K`;
    };

    return (
        <motion.div
            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-[#0F172A]/5 hover:shadow-xl hover:shadow-[#0F172A]/10 transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
        >
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                    src={property.image}
                    alt={property.address}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                />

                {/* Price Badge */}
                <div className="absolute top-4 left-4">
                    <motion.div
                        className="px-4 py-2 bg-[#0F172A]/90 backdrop-blur-sm text-white font-bold text-lg rounded-xl"
                        whileHover={{ scale: 1.05 }}
                    >
                        {formatPrice(property.price)}
                    </motion.div>
                </div>

                {/* Favorite Button */}
                <motion.button
                    className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Heart className="h-5 w-5 text-[#111827] hover:text-[#EF4444] transition-colors" />
                </motion.button>

                {/* Featured Tag */}
                {property.featured && (
                    <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-[#22C55E] text-white text-xs font-semibold rounded-full">
                            Featured
                        </span>
                    </div>
                )}

                {/* Property Type Tag */}
                <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[#111827] text-xs font-medium rounded-full">
                        {property.type}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Address */}
                <h3 className="text-lg font-semibold text-[#111827] mb-2 line-clamp-1 group-hover:text-[#3B82F6] transition-colors">
                    {property.address}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-[#6B7280] text-sm mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>{property.city}</span>
                </div>

                {/* Features */}
                <div className="flex items-center gap-4 text-[#6B7280] text-sm">
                    <div className="flex items-center gap-1.5">
                        <Bed className="h-4 w-4" />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Bath className="h-4 w-4" />
                        <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Square className="h-4 w-4" />
                        <span>{property.sqft.toLocaleString()} sqft</span>
                    </div>
                </div>

                {/* CTA Button */}
                <motion.button
                    className="w-full mt-4 py-3 bg-[#F8FAFC] hover:bg-[#3B82F6] text-[#111827] hover:text-white font-medium rounded-xl transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    View Details
                </motion.button>
            </div>
        </motion.div>
    );
}

// Sample data for development
export const sampleProperties: Property[] = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        price: 850000,
        address: '123 Palm Beach Drive',
        city: 'Miami Beach, FL',
        beds: 4,
        baths: 3,
        sqft: 2800,
        type: 'House',
        featured: true,
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
        price: 1250000,
        address: '456 Marina Bay Circle',
        city: 'San Francisco, CA',
        beds: 5,
        baths: 4,
        sqft: 3500,
        type: 'Villa',
        featured: true,
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        price: 675000,
        address: '789 Sunset Ridge Avenue',
        city: 'Los Angeles, CA',
        beds: 3,
        baths: 2,
        sqft: 2100,
        type: 'Apartment',
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        price: 920000,
        address: '321 Ocean View Terrace',
        city: 'San Diego, CA',
        beds: 4,
        baths: 3,
        sqft: 2650,
        type: 'House',
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        price: 1450000,
        address: '654 Highland Park Boulevard',
        city: 'Denver, CO',
        beds: 5,
        baths: 4,
        sqft: 4200,
        type: 'Condo',
        featured: true,
    },
    {
        id: 6,
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
        price: 550000,
        address: '987 Garden Grove Lane',
        city: 'Austin, TX',
        beds: 3,
        baths: 2,
        sqft: 1850,
        type: 'Townhouse',
    },
    {
        id: 7,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
        price: 780000,
        address: '135 Riverside Drive',
        city: 'Portland, OR',
        beds: 4,
        baths: 3,
        sqft: 2400,
        type: 'House',
    },
    {
        id: 8,
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
        price: 1100000,
        address: '246 Mountain View Road',
        city: 'Seattle, WA',
        beds: 4,
        baths: 3,
        sqft: 3000,
        type: 'Villa',
    },
];