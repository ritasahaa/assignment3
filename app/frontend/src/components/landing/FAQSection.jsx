import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/mockData';

const FAQSection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="pointer-events-none absolute z-0 right-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E63A1A]">
              <span>Support Center</span>
            </div>
          </div>
          <div className="mx-auto text-center max-w-[920px] mt-7">
            <h2 className="text-[46px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#201d1b] md:text-[60px]">Frequently Asked Questions</h2>
            <p className="mt-6 text-[18px] leading-[1.85] text-[#6f6966]">Everything you need to know about booking, drivers, payments, and travel experience.</p>
          </div>
          <div className="mx-auto mt-12 max-w-[860px]">
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group rounded-[28px] border border-[#f1e9e5] bg-white shadow-[0_10px_22px_rgba(31,27,24,0.04)] transition-colors open:border-[#efd8cf] cursor-pointer">
                  <summary className="flex min-h-[56px] list-none items-center justify-between px-6 py-4 text-left text-[16px] font-medium text-[#6d6866] [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <ChevronDown className="h-[18px] w-[18px] shrink-0 text-[#FF3E1D] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-6 pb-6 pt-1">
                    <p className="text-[15px] leading-8 text-[#6f6966]">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
            <div className="relative mt-7 flex flex-col gap-4 rounded-[22px] border border-transparent px-6 py-6 bg-[rgba(255,62,29,0.08)] shadow-[0_16px_36px_rgba(255,62,29,0.14),0_6px_16px_rgba(31,27,24,0.06)] sm:flex-row sm:items-center sm:justify-between md:px-7 md:py-7">
              <div>
                <p className="text-[16px] font-bold tracking-[-0.02em] text-[#E63A1A]">Still have questions?</p>
                <p className="mt-2 text-[14px] leading-6 text-[#7a726f]">We&apos;re here to help you anytime.</p>
              </div>
              <button className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#FF3E1D] px-7 text-[15px] font-bold text-white shadow-[0_14px_24px_rgba(255,62,29,0.2)] transition-all duration-300 hover:-translate-y-0.5">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default FAQSection;
