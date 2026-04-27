'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Home, Building2, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Buy', href: '/buy' },
    { label: 'Rent', href: '/rent' },
    { label: 'Contact', href: '/contact' },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    const backgroundOpacity = useTransform(scrollY, [0, 50], [0, 1]);
    const backdropBlur = useTransform(scrollY, [0, 50], [0, 10]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            style={{
                backgroundColor: `rgba(255, 255, 255, ${backgroundOpacity.get()})`,
                backdropFilter: `blur(${backdropBlur.get()}px)`,
            }}
            animate={{
                backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0)',
                backdropFilter: isScrolled ? 'blur(10px)' : 'blur(0px)',
            }}
            transition={{ duration: 0.3 }}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3B82F6]">
                            <Home className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-[#0F172A]">Estate</span>
                    </motion.div>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-[#111827] hover:text-[#3B82F6] transition-colors relative"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {link.label}
                                <motion.span
                                    className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#3B82F6] rounded-full"
                                    initial={{ width: 0 }}
                                    whileHover={{ width: '100%' }}
                                    transition={{ duration: 0.2 }}
                                />
                            </motion.a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button className="bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-[#3B82F6]/20">
                            <Building2 className="mr-2 h-4 w-4" />
                            List Property
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-[#111827]"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <motion.div
                    className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: mobileMenuOpen ? 1 : 0, height: mobileMenuOpen ? 'auto' : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="space-y-2 py-4 bg-white/95 backdrop-blur-lg rounded-xl mt-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="block px-4 py-3 text-sm font-medium text-[#111827] hover:bg-[#F8FAFC] rounded-lg"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="px-4 pt-2">
                            <Button className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white">
                                <Building2 className="mr-2 h-4 w-4" />
                                List Property
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
}