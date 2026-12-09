import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ theme, toggleTheme }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Work', href: '#work' },
        { name: 'Services', href: '#services' },
        { name: 'Process', href: '#process' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'About', href: '#about' },
        { name: 'Blog', href: '#blog' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <nav
                className={`site-navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    isScrolled
                        ? 'bg-[var(--surface)]/95 backdrop-blur-md shadow-sm py-3'
                        : 'bg-[var(--surface)]/90 backdrop-blur-md py-4'
                }`}
            >
                <div className="container mx-auto px-6 md:px-12 flex justify-between items-center gap-4">
                    <a href="#" className="flex items-center" aria-label="Kaelor Technologies home">
                        <span className="relative block h-16 md:h-20 aspect-[1.27]">
                        <img
                            src="/logo-light.png"
                            alt={theme === 'light' ? 'Kaelor Technologies' : ''}
                            aria-hidden={theme !== 'light'}
                            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}
                        />
                        <img
                            src="/logo-dark.png"
                            alt={theme === 'dark' ? 'Kaelor Technologies' : ''}
                            aria-hidden={theme !== 'dark'}
                            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`}
                        />
                        </span>
                    </a>

                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-body font-medium text-[var(--text)] hover:text-[var(--primary-blue)] transition-colors duration-200"
                            >
                                {link.name}
                            </a>
                        ))}

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="relative block h-[18px] w-[18px]" aria-hidden="true">
                                <Sun size={18} className={`absolute inset-0 transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />
                                <Moon size={18} className={`absolute inset-0 transition-opacity duration-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`} />
                            </span>
                        </button>

                        <a
                            href="#contact"
                            className="primary-button px-6 py-2.5 text-sm font-body font-medium"
                        >
                            Request a Quote
                        </a>
                    </div>

                    <div className="lg:hidden flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="theme-toggle"
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="relative block h-[18px] w-[18px]" aria-hidden="true">
                                <Sun size={18} className={`absolute inset-0 transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />
                                <Moon size={18} className={`absolute inset-0 transition-opacity duration-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`} />
                            </span>
                        </button>

                        <button
                            className="z-50 text-[var(--heading)]"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-[var(--primary-navy)] z-40 flex flex-col justify-center items-center pt-20"
                    >
                        <div className="flex flex-col space-y-6 text-center">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-2xl font-display text-white hover:text-[var(--accent-blue)] transition-colors"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <motion.a
                                href="#contact"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.05 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="bg-primary-blue text-white px-8 py-3 rounded text-sm font-body font-medium mt-4"
                            >
                                Request a Quote
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
