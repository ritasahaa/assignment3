import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BadgeCheck, Clock, CircleX, CircleCheck, Shield, PhoneIncoming, CarFront } from 'lucide-react';
import { traditionalCabsIssues, aavorideAdvantages } from '../../data/mockData';

const iconMap = {
  CircleCheck: CircleCheck,
  BadgeIndianRupee: BadgeCheck,
  Headset: PhoneIncoming,
  Shield: Shield,
  PhoneIncoming: PhoneIncoming,
  ClipboardCheck: Clock,
  CarFront: CarFront,
};

const WhyPreferSection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden py-[72px] md:py-24">
        {/* Orange glow */}
        <div className="pointer-events-none absolute z-0 right-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[11px] font-semibold tracking-normal text-[#E63A1A]">
              <ShieldCheck className="h-3.5 w-3.5" /><span>Safe Ride</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d5ebfb] bg-[#edf7ff] px-4 py-2 text-[11px] font-semibold tracking-normal text-[#2d78a8]">
              <BadgeCheck className="h-3.5 w-3.5" /><span>Verified</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e9eaef] bg-[#f4f5f8] px-4 py-2 text-[11px] font-semibold tracking-normal text-[#5f647d]">
              <Clock className="h-3.5 w-3.5" /><span>24 / 7</span>
            </div>
          </div>
          {/* Heading */}
          <div className="mx-auto text-center max-w-[760px] mt-8">
            <h2 className="text-[clamp(2rem,7vw,3.375rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#201d1b]">
              Why Travellers Prefer <span className="text-[#FF3E1D]">AAVORide</span>
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#6f6966] md:text-[18px] md:leading-8">Safe, transparent, and hassle-free rides designed for modern travelers.</p>
          </div>
          {/* Comparison Grid */}
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {/* Traditional Cabs */}
            <div className="glass-panel-soft relative rounded-[28px] px-7 pb-8 pt-10 md:px-8">
              <div className="absolute right-0 top-0 rounded-bl-[26px] rounded-tr-[28px] px-7 py-4 text-[15px] font-bold bg-[#ebe7e5] text-[#6c6764]">Traditional Cabs</div>
              <div className="space-y-6 pt-3">
                {traditionalCabsIssues.map((item) => (
                  <div key={item.title} className="grid grid-cols-[auto_1fr] items-start gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-[#FF3E1D]">
                      <CircleX className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-[15px] font-extrabold leading-6 text-[#2a2421] md:text-[17px]">{item.title}</p>
                      <p className="mt-1 text-[14px] leading-6 text-[#6f6966]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* AAVORide Experience */}
            <div className="glass-panel-soft relative rounded-[28px] px-7 pb-8 pt-10 md:px-8">
              <div className="absolute right-0 top-0 rounded-bl-[26px] rounded-tr-[28px] px-7 py-4 text-[15px] font-bold bg-[#FF3E1D] text-white">AAVORide Experience</div>
              <div className="space-y-6 pt-3">
                {aavorideAdvantages.map((item) => {
                  const Icon = iconMap[item.icon] || CircleCheck;
                  return (
                    <div key={item.title} className="grid grid-cols-[auto_1fr] items-start gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[rgba(255,62,29,0.08)] text-[#FF3E1D]">
                        <Icon className="h-[30px] w-[30px]" />
                      </div>
                      <div>
                        <p className="text-[15px] font-extrabold leading-6 text-[#2a2421] md:text-[17px]">{item.title}</p>
                        <p className="mt-1 text-[14px] leading-6 text-[#6f6966]">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default WhyPreferSection;
