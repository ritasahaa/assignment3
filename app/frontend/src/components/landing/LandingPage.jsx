"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import HeroSection from './HeroSection';
import StatsStrip from './StatsStrip';
import PartnersSection from './PartnersSection';
import DriverPartnerSection from './DriverPartnerSection';
import StepsSection from './StepsSection';
// import WhyAAVORide from './WhyAAVORide';
// import CitiesSection from './CitiesSection';
import FAQSection from './FAQSection';
import CTASection from './CTASection';
import Footer from './Footer';
import TestimonialsSection from './TestimonialsSection';

const LandingPage = () => {
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCTA(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="landing-shell overflow-x-hidden pb-24 md:pb-0">
      <HeroSection />
      <StatsStrip />
      <PartnersSection />
      <DriverPartnerSection />
      <StepsSection />
      <CTASection />
      <FAQSection />
      <Footer />
      
      {/* <WhyAAVORide /> */}
      {/* <CitiesSection /> */}
      {/* <TestimonialsSection /> */}

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed inset-x-0 bottom-0 z-50 px-3 md:hidden"
            style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
          >
            <div className="mx-auto max-w-[420px]">
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d2363] px-6 h-14 w-full text-[18px] font-extrabold tracking-[-0.03em] text-white shadow-[0_18px_36px_rgba(29,35,99,0.24)] transition-all duration-300 hover:shadow-[0_22px_42px_rgba(29,35,99,0.3)] hover:-translate-y-0.5">
                <Smartphone className="h-[18px] w-[18px]" />
                <span>Book Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default LandingPage;
