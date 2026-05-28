import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';

const CTASection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
        <section className="relative overflow-hidden bg-[linear-gradient(90deg,#FFECE8_0%,#FFD2CC_40%,#FFCDC6_100%)] py-12 md:py-16 text-[#1a1a1a] rounded-[18px] border border-[#FF3E1D]">
          <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)] relative z-10">
          <div className="mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
            <h2 className="text-[48px] font-extrabold leading-[0.96] tracking-[-0.05em] text-[#1a1a1a] md:text-[64px] whitespace-nowrap">Ready to Grow with AAVORIDE Partner?</h2>
              <p className="mt-5 max-w-[760px] text-[16px] leading-7 text-[#1a1a1a] md:text-[18px]">Join thousands of drivers, fleet agencies, and car owners earning more with flexible<br className="hidden md:inline"/>opportunities, secure payouts, and a trusted mobility platform.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FF3E1D] px-8 py-3 text-[16px] font-bold text-white shadow-[0_16px_32px_rgba(255,62,29,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_rgba(255,62,29,0.3)] sm:w-auto">
                Book Via App
              </button>
              <button className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3 text-[16px] font-bold text-[#1b1a1a] shadow-[0_16px_32px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 sm:w-auto">
               Join as a Partner
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CTASection;
