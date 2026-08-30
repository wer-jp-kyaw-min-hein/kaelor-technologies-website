import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section className="py-24" style={{ background: 'var(--brand-gradient)' }}>
            <div className="container mx-auto px-6 md:px-12 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">
                        Ready to build something?
                    </h2>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-10 py-5 bg-white text-primary-blue rounded-xl font-display font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        LET'S TALK &rarr;
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
