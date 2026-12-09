import React from 'react';
import Hero from '../components/Hero';
import CredibilityStrip from '../components/CredibilityStrip';
import Services from '../components/Services';
import WorkGrid from '../components/WorkGrid';
import Process from '../components/Process';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Team from '../components/Team';
import Blog from '../components/Blog';
import CTA from '../components/CTA';
import Contact from '../components/Contact';

const Home = ({ theme }) => {
    return (
        <>
            <Hero theme={theme} />
            <CredibilityStrip />
            <Services />
            <WorkGrid />
            <Process />
            <Pricing />
            <Testimonials />
            <Team />
            <Blog />
            <CTA />
            <Contact />
        </>
    );
};

export default Home;
