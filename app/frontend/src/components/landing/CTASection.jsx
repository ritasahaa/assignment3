import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';

const CTASection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden bg-[#1c1c1c] py-20 text-white md:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#1e1e1e_0%,#1b1b1b_52%,#191919_100%)]" />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)] relative z-10">
          <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
            <h2 className="text-[44px] font-extrabold leading-[0.96] tracking-[-0.05em] text-white md:text-[64px]">Your next ride starts in the app.</h2>
            <p className="mt-5 max-w-[440px] text-[16px] leading-7 text-white/[0.58] md:text-[18px]">Join the electric revolution of urban mobility today.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FF3E1D] px-8 py-3 text-[16px] font-bold text-white shadow-[0_16px_32px_rgba(255,62,29,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_rgba(255,62,29,0.3)] sm:w-auto">
                <Apple className="h-5 w-5" />App Store
              </button>
              <button className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3 text-[16px] font-bold text-[#1b1a1a] shadow-[0_16px_32px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 sm:w-auto">
                <Play className="h-5 w-5 fill-current" />Play Store
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CTASection;
