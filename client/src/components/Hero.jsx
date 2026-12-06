import React from 'react';
import { motion } from 'framer-motion';
const Hero = ({ theme = 'light' }) => {
    return (
        <section className="hero-section relative w-full min-h-screen flex items-start overflow-hidden border border-[#001E50]/10 font-manrope pt-28 pb-12 sm:pt-33 md:pt-37 lg:pt-42">

            {/* Background Image Layer */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-80">
                <img
                    src="/hero-light.webp"
                    alt=""
                    aria-hidden="true"
                    data-theme-image="light"
                    fetchPriority={theme === 'light' ? 'high' : 'low'}
                    decoding="async"
                    className={`hero-background-image absolute inset-0 w-full h-full transition-opacity duration-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}
                />
                <img
                    src="/hero-dark.webp"
                    alt=""
                    aria-hidden="true"
                    data-theme-image="dark"
                    fetchPriority={theme === 'dark' ? 'high' : 'low'}
                    decoding="async"
                    className={`hero-background-image absolute inset-0 w-full h-full transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`}
                />
            </div>

            <div className={`hero-overlay-light absolute inset-0 pointer-events-none transition-opacity duration-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`hero-overlay-dark absolute inset-0 pointer-events-none transition-opacity duration-300 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />

            {/* Main Hero Content (Responsive Container) */}
            <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 w-full max-w-[1440px]">
                <div className="flex flex-col items-start text-left max-w-[920px] ml-5 md:ml-8 lg:ml-19">

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="hero-title text-[2rem] sm:text-5xl md:text-[54px] lg:text-[64px] font-manrope font-bold text-[#103163] tracking-[-1px] leading-[1.05] md:leading-[1.1]"
                    >
                        Building digital solutions <br />
                        that <span className="hero-highlight text-[#335CFF]">empower growth.</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="hero-description text-[#103163] text-sm sm:text-base md:text-[18px] lg:text-[20px] leading-[1.6] font-normal mt-4 mb-6 max-w-[600px] md:max-w-[779px]"
                    >
                        We build scalable software solutions for ambitious businesses.
                    </motion.p>

                    {/* CTA Button with Arrow */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 mt-5 sm:mt-7"
                    >
                        <a
                            href="#contact"
                            className="group inline-flex items-center justify-center gap-2 w-[160px] sm:w-[190px] h-[40px] sm:h-[46px] text-white font-normal rounded-full bg-gradient-to-r from-[#335CFF] to-[#103163] shadow-md shadow-blue-500/20 hover:opacity-95 transition-all text-sm sm:text-base"
                        >
                            <span>Start a project</span>
                            <svg
                                xmlns="http://w3.org"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                />
                            </svg>
                        </a>



                    </motion.div>

                </div>
            </div>

        </section>
    );
};

export default Hero;
