import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { travelSolutions } from '../../data/mockData';

const TravelSolutions = () => {
  const large = travelSolutions[0];
  const small = travelSolutions.slice(1);

  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden pb-[72px] md:pb-24" id="services">
        <div className="pointer-events-none absolute z-0 left-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="mx-auto text-center max-w-[860px]">
            <h2 className="text-[clamp(2rem,7vw,3.375rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#201d1b]">
              Travel Solutions for <span className="text-[#FF3E1D]">Every Journey</span>
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#6f6966] md:text-[18px] md:leading-8">From airport rides to outstation adventures experience smarter, safer, and more comfortable travel with AAVORide.</p>
          </div>
          <div className="mt-12">
            <div className="grid auto-rows-[minmax(200px,auto)] gap-[18px] sm:auto-rows-[minmax(220px,1fr)] md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(226px,1fr)]">
              {/* Large Card */}
              <article className="group relative h-full overflow-hidden rounded-[28px] border border-transparent bg-[#ead5c8] shadow-[0_24px_60px_rgba(31,27,24,0.08)] md:rounded-[30px] min-h-[470px] lg:col-span-2 lg:row-span-2 lg:min-h-0 cursor-pointer">
                <img alt={large.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" src={large.image} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.10)_48%,rgba(0,0,0,0.32)_100%)]" />
                <div className="absolute left-5 top-5 rounded-full bg-[#FF3E1D] px-4 py-1.5 text-[11px] font-bold text-white shadow-[0_12px_24px_rgba(255,62,29,0.22)]">Most Popular</div>
                <div className="absolute rounded-[24px] bg-[#f2efed]/[0.72] backdrop-blur-xl shadow-[0_20px_44px_rgba(31,27,24,0.18)] sm:rounded-[28px] right-4 bottom-4 h-[200px] w-[229px] px-4 py-3.5 sm:bottom-[14px] sm:right-[18px] sm:h-auto sm:w-[400px] sm:px-7 sm:py-7">
                  <h3 className="text-[22px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#231f1c] md:text-[23px]">{large.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-[#5f5955] sm:line-clamp-none sm:text-[14px] sm:leading-[1.95]">{large.desc}</p>
                  <button className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FF3E1D] px-5 py-3 text-[15px] font-semibold text-white sm:mt-4 sm:text-[14px]">
                    Book via App <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
              {/* Small Cards */}
              {small.map((s) => (
                <article key={s.title} className="group relative h-full overflow-hidden rounded-[28px] border border-transparent bg-[#ead5c8] shadow-[0_24px_60px_rgba(31,27,24,0.08)] md:rounded-[30px] h-[225px] min-h-[225px] sm:h-auto sm:min-h-[226px] lg:min-h-0 cursor-pointer">
                  <img alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" src={s.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.02)_45%,rgba(0,0,0,0.72)_100%)]" />
                  <div className="absolute inset-x-4 bottom-4 text-white sm:inset-x-6 sm:bottom-5">
                    <div className="flex w-full items-center rounded-full border border-white/10 bg-white/[0.24] px-3 py-1.5 backdrop-blur-[1px] sm:px-4 sm:py-2">
                      <h3 className="w-full text-left text-[15px] leading-none tracking-[-0.03em] sm:text-[17px]">{s.title}</h3>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.5] text-white/80 sm:text-[14px]">{s.desc}</p>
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

export default TravelSolutions;
