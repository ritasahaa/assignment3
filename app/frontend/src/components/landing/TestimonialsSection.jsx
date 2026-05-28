import React from 'react';
import { motion } from 'framer-motion';
import { Star, BadgeCheck } from 'lucide-react';
import { testimonials } from '../../data/mockData';

const TestimonialsSection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden pb-24 pt-18 md:pb-28 md:pt-20">
        <div className="pointer-events-none absolute z-0 right-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E63A1A]">
              <BadgeCheck className="h-[15px] w-[15px]" /><span>Trusted By Travelers</span>
            </div>
          </div>
          <div className="mx-auto text-center max-w-[960px] mt-7">
            <h2 className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#201d1b] md:text-[62px]">
              Stories from <span className="text-[#FF3E1D]">Our Travelers.</span>
            </h2>
            <p className="mt-6 text-[18px] leading-[1.8] text-[#6f6966]">Honest reviews from people who travel smart with AAVORide.</p>
          </div>
          <div className="mt-14 grid gap-5 md:gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <article key={t.name} className="rounded-[24px] border border-transparent bg-white p-7 shadow-[0_18px_36px_rgba(31,27,24,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(31,27,24,0.1)] md:p-8">
                <div className="flex items-center gap-1 text-[#FF3E1D]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 text-[15px] leading-8 text-[#625d5a]">{t.text}</p>
                <div className="mt-7 flex items-center gap-3.5">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full">
                    <img alt={t.name} loading="lazy" className="h-full w-full object-cover" src={t.avatar} />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold tracking-[-0.02em] text-[#201d1b]">{t.name}</p>
                    <p className="text-[13px] text-[#8a837f]">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default TestimonialsSection;
