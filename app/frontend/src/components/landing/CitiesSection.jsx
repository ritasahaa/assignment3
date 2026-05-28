import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { cities } from '../../data/mockData';

const CitiesSection = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="pointer-events-none absolute z-0 left-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E63A1A]">
              <MapPin className="h-[15px] w-[15px]" /><span>Our Reach</span>
            </div>
          </div>
          <div className="mx-auto text-center max-w-[760px] mt-7">
            <h2 className="text-[clamp(2rem,7vw,3.375rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#201d1b]">
              Available Now in <span className="text-[#FF3E1D]">Your City.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#6f6966] md:text-[18px] md:leading-8">
              From Ahmedabad to Vadodara — AAVORide connects riders with trusted drivers across major Gujarat cities.
            </p>
          </div>
          <div className="mt-14">
            <div className="hide-scrollbar -mx-5 flex gap-[16px] overflow-x-auto px-5 py-4 sm:-mx-6 sm:gap-[18px] sm:px-6 md:-mx-0 md:px-0 md:py-0 md:justify-center md:flex-wrap">
              {cities.map((city) => (
                <article key={city.name} className="group relative h-[380px] w-[280px] shrink-0 overflow-hidden rounded-[16px] bg-[#111] shadow-[0_16px_36px_rgba(31,27,24,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-2">
                  <img alt={city.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" src={city.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,18,0.01)_0%,rgba(5,8,18,0.08)_44%,rgba(5,8,18,0.72)_100%)]" />
                  <div className="absolute inset-x-5 bottom-4 text-white">
                    <h3 className="mt-1 text-[33px] font-extrabold leading-none tracking-[-0.04em]">{city.name}</h3>
                    <p className="mt-1.5 text-[13px] font-medium text-white/[0.86]">• {city.drivers} Active Drivers</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CitiesSection;
