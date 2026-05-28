import React from 'react';
import { motion } from 'framer-motion';
import { CarFront, IndianRupee, UserCheck, BadgeCheck, Smartphone, ArrowRight } from 'lucide-react';
import { whyAAVORideFeatures, travelDarkImage } from '../../data/mockData';

const featureIconMap = {
  CarFront: CarFront,
  IndianRupee: IndianRupee,
  UserRoundCheck: UserCheck,
  BadgeCheck: BadgeCheck,
};

const WhyAAVORide = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <section className="relative overflow-hidden py-20 md:py-24" id="about">
        <div className="pointer-events-none absolute z-0 right-[-252px] top-1/2 -translate-y-1/2" style={{ width: 570, height: 570, borderRadius: 16, filter: 'blur(163px)', backgroundColor: 'rgba(255, 62, 29, 0.2)' }} />
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E63A1A]">
              <span>Why AAVORide</span>
            </div>
          </div>
          <div className="mx-auto text-center max-w-[820px] mt-7">
            <h2 className="text-[clamp(2rem,7vw,3.375rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#201d1b]">
              The real <span className="text-[#FF3E1D]">AAVO</span> experience lives inside the app.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#6f6966] md:text-[18px] md:leading-8">
              We&apos;ve stripped away the noise. No websites, no calls-just pure, high-velocity booking at your fingertips.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] lg:items-stretch">
            {/* Feature Cards Grid */}
            <div className="grid gap-4 md:grid-cols-2 md:gap-5">
              {whyAAVORideFeatures.map((feat) => {
                const Icon = featureIconMap[feat.icon] || CarFront;
                return (
                  <article key={feat.title} className="group cursor-pointer rounded-[18px] border border-[#ece8e5] bg-white px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(31,27,24,0.16)] md:min-h-[186px] md:px-6 md:py-6 md:shadow-[0_10px_24px_rgba(31,27,24,0.06)]">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-[18px] border border-[rgba(255,62,29,0.10)] bg-[rgba(255,62,29,0.08)] text-[#FF3E1D] transition-colors duration-300 group-hover:border-[#FF3E1D] group-hover:bg-[#FF3E1D] group-hover:text-white">
                      <span className="relative block h-[28px] w-[28px]">
                        <Icon className="h-full w-full" />
                        {feat.dot && <span className="absolute right-[-2px] top-[-2px] h-[10px] w-[10px] rounded-full bg-[#FF3E1D] transition-colors duration-300 group-hover:bg-white" />}
                      </span>
                    </div>
                    <h3 className="mt-8 text-[18px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#201d1b] md:mt-10">{feat.title}</h3>
                    <p className="mt-4 max-w-[280px] text-[14px] leading-[1.65] text-[#6f6966] md:text-[15px]">{feat.desc}</p>
                  </article>
                );
              })}
            </div>
            {/* Dark Promo Card */}
            <article className="relative min-h-[360px] overflow-hidden rounded-[22px] border border-transparent bg-[#17181b] px-6 py-6 text-white shadow-[0_18px_38px_rgba(0,0,0,0.18)] md:min-h-[420px] md:px-7 md:py-7 lg:h-full lg:min-h-0 transition-all duration-300 hover:-translate-y-1">
              <img alt="AAVORide in-app" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center opacity-95 transition-transform duration-500 hover:scale-[1.04]" src={travelDarkImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,19,0.58)_0%,rgba(18,19,22,0.78)_42%,rgba(17,17,19,0.92)_100%)]" />
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#FF3E1D] text-white shadow-[0_14px_24px_rgba(255,62,29,0.28)]">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="mt-12 max-w-[250px] text-[30px] font-extrabold leading-[0.98] tracking-[-0.05em] md:mt-14 md:text-[38px]">Experience Seamless Travel</h3>
                <p className="mt-7 max-w-[292px] text-[15px] leading-[1.65] text-white/[0.78] md:text-[16px]">Book trusted cabs, tempo travellers, and airport rides with verified drivers, transparent pricing, and smooth journeys across India.</p>
                <div className="mt-auto flex flex-col items-center pt-8 md:pt-10">
                  <button className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#FF3E1D] px-6 py-3 text-[13px] font-bold text-white shadow-[0_14px_24px_rgba(255,62,29,0.22)] sm:w-auto">
                    Download AAVORide App <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-7 text-center text-[12px] text-white/40">Available on iOS & Android</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default WhyAAVORide;
