import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Shield, Award } from 'lucide-react';

const Footer = () => {
    const [email, setEmail] = useState('');

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        // Handle newsletter submission
        console.log('Newsletter signup:', email);
        setEmail('');
    };

    const footerLinks = {
        services: [
            { name: 'Custom Software Development', href: '#services' },
            { name: 'Web Application Development', href: '#services' },
            { name: 'SaaS & MVP Development', href: '#services' },
            { name: 'AI Automation & Integrations', href: '#services' },
            { name: 'API Development & Integration', href: '#services' },
            { name: 'UI/UX Design', href: '#services' },
            { name: 'Software Consulting', href: '#services' },
            { name: 'Support & Maintenance', href: '#services' },
        ],
        company: [
            { name: 'About Us', href: '#about' },
            { name: 'Our Team', href: '#team' },
            { name: 'Case Studies', href: '#work' },
            { name: 'Pricing', href: '#pricing' },
            { name: 'Process', href: '#process' },
            { name: 'Blog', href: '#blog' },
        ],
        resources: [
            { name: 'Blog', href: '#blog' },
            { name: 'Design Resources', href: '#blog' },
            { name: 'Engineering Insights', href: '#blog' },
            { name: 'Product Strategy', href: '#blog' },
            { name: 'Careers', href: '#' },
            { name: 'Contact', href: '#contact' },
        ],
        legal: [
            { name: 'Privacy Policy', href: '#' },
            { name: 'Terms of Service', href: '#' },
            { name: 'Cookie Policy', href: '#' },
            { name: 'Accessibility', href: '#' },
        ],
    };

    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/company/kaelor-technologies/about/', label: 'LinkedIn' },
        { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
        { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61592488480286', label: 'Facebook' },
        { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    ];

    const badges = [
        { icon: Shield, text: 'ISO Certified' },
        { icon: Award, text: 'Award Winning' },
    ];

    return (
        <footer className="dark-section">
            {/* Main Footer Content */}
            <div className="container mx-auto px-6 md:px-12 py-16 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <a href="#" className="inline-block mb-6">
                            <img src="/logo.jpeg" alt="Kaelor Technologies Logo" loading="lazy" decoding="async" className="h-16 md:h-20 w-auto" />
                        </a>
                        <p className="font-body text-gray-300 mb-6 max-w-md leading-relaxed">
                            We design and build digital products that help businesses grow. 
                            Classic design principles meet modern technology.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3 mb-6">
                            <a href="tel:+817094604467" className="flex items-center gap-3 text-gray-300 hover:text-accent-blue transition-colors">
                                <Phone className="w-4 h-4" />
                                <span className="font-body text-sm">+81-70-9460-4467</span>
                            </a>
                            <a href="mailto:kaelortechnologies@gmail.com
" className="flex items-center gap-3 text-gray-300 hover:text-accent-blue transition-colors">
                                <Mail className="w-4 h-4" />
                                <span className="font-body text-sm">kaelortechnologies@gmail.com
                                </span>
                            </a>
                            <a
                                href="https://www.google.com/maps/place/Kaelor+Technologies/@35.7006558,139.7607835,1058m/data=!3m2!1e3!4b1!4m6!3m5!1s0x60188d08652c7c55:0x3242a25eca7a37f5!8m2!3d35.7006558!4d139.7607835!16s%2Fg%2F11nvm93dcr?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-3 text-gray-300 hover:text-accent-blue transition-colors"
>
                            <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                            <span className="font-body text-sm">
                            1-19 Kanda Surugadai 2-chome (Kaede-dori)
                             <br />
                             Chiyoda City, Tokyo 101-0062
                             </span>
                            </a>
                        </div>

                        {/* Badges */}
                        <div className="flex flex-wrap gap-4">
                            {badges.map((badge, index) => (
                                <div key={index} className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded text-xs font-body">
                                    <badge.icon className="w-4 h-4 text-accent-blue" />
                                    <span>{badge.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4 text-white">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="font-body text-sm text-gray-300 hover:text-accent-blue transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4 text-white">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="font-body text-sm text-gray-300 hover:text-accent-blue transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Column */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4 text-white">
                            Resources
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="font-body text-sm text-gray-300 hover:text-accent-blue transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="border-t border-white/20 pt-12 mb-12">
                    <div className="max-w-2xl">
                        <h3 className="font-display text-2xl font-bold mb-3 text-white">
                            Subscribe to our Newsletter
                        </h3>
                        <p className="font-body text-sm text-gray-300 mb-6">
                            Get the latest insights on design, engineering, and product strategy delivered to your inbox.
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="flex-1 px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-accent-blue transition-colors font-body"
                            />
                            <button
                                type="submit"
                                className="px-8 py-3 bg-accent-blue text-primary-navy rounded font-body font-bold hover:bg-accent-blue-400 transition-colors whitespace-nowrap"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* Copyright & Legal */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 text-sm font-body text-gray-300">
                            <p>&copy; {new Date().getFullYear()} Kaelor Technologies. All rights reserved.</p>
                            <div className="flex items-center gap-4">
                                {footerLinks.legal.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.href}
                                        className="hover:text-accent-blue transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent-blue hover:text-primary-navy transition-all duration-200"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
