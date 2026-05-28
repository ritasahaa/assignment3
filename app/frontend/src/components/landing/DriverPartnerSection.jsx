'use client';

import { motion } from 'framer-motion';
import { CreditCard, MapPin, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: 'High Earnings',
    description: 'Earn up to 30% more per KM.',
  },
  {
    icon: MapPin,
    title: 'Intercity Trips',
    description: 'Stable long-distance routes.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure',
    description: '24/7 road assistance & support.',
  },
];

// ── Mock phone UI ──────────────────────────────────────────────
const PhoneMockup = () => (
  <div className="relative mx-auto w-[270px]">
    {/* Pink glow behind phone */}
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3E1D]/10 blur-[80px]" />

    {/* Phone shell */}
    <div className="relative z-10 overflow-hidden rounded-[36px] border-[6px] border-[#1a1a1a] bg-[#f8f8f8] shadow-[0_32px_80px_rgba(0,0,0,0.22)]">
      {/* Status bar */}
      <div className="flex items-center justify-between bg-white px-4 pt-3 pb-1 text-[9px] font-semibold text-[#1a1a1a]">
        <span>3:25</span>
        <div className="h-3 w-3 rounded-full bg-[#1a1a1a]" />
        <span>●●●</span>
      </div>

      {/* App content */}
      <div className="bg-white px-3 pb-4">
        {/* Greeting */}
        <div className="flex items-center gap-2 py-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF3E1D] text-[10px] font-bold text-white">A</div>
          <div>
            <p className="text-[10px] font-bold text-[#1a1a1a]">Hi, Ajay 👋 How are you today?</p>
            <p className="text-[8px] text-[#aaa]">@ldryrista1</p>
          </div>
        </div>

        {/* Trip request banner */}
        <div className="mb-2 flex items-center justify-between rounded-xl bg-[#FFF0EE] px-3 py-2">
          <p className="text-[9px] font-semibold text-[#FF3E1D]">trip request</p>
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF3E1D]">
            <span className="text-[8px] text-white">›</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div className="rounded-xl bg-[#f5f5f5] p-2">
            <p className="text-[8px] text-[#aaa]">My Bookings</p>
            <p className="text-[13px] font-extrabold text-[#1a1a1a]">2 ↑</p>
            <p className="text-[8px] text-green-500">Increased</p>
          </div>
          <div className="rounded-xl bg-[#f5f5f5] p-2">
            <p className="text-[8px] text-[#aaa]">Monthly Earnings</p>
            <p className="text-[13px] font-extrabold text-[#1a1a1a]">2,000 ↑</p>
            <p className="text-[8px] text-green-500">Increased</p>
          </div>
          <div className="rounded-xl bg-[#f5f5f5] p-2">
            <p className="text-[8px] text-[#aaa]">Rating</p>
            <p className="text-[13px] font-extrabold text-[#1a1a1a]">⭐ 4.8</p>
            <p className="text-[8px] text-red-400">Decreased</p>
          </div>
          <div className="rounded-xl bg-[#FFF0EE] p-2 flex flex-col justify-center">
            <p className="text-[8px] font-bold text-[#FF3E1D]">On Duty</p>
            <div className="mt-1 flex items-center gap-1">
              <div className="h-3 w-6 rounded-full bg-green-400" />
            </div>
          </div>
        </div>

        {/* Latest Trips */}
        <div className="rounded-xl bg-[#f5f5f5] p-2">
          <p className="mb-1 text-[9px] font-bold text-[#1a1a1a]">Latest Trips</p>
          <div className="flex items-start gap-2">
            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#ddd] text-[8px] font-bold">AP</div>
            <div>
              <p className="text-[9px] font-semibold text-[#1a1a1a]">Abhi Patel</p>
              <p className="text-[7px] text-[#aaa]">Posted · 1 hours ago</p>
              <p className="text-[7px] text-[#555] mt-0.5">Hanehwar Colony → Aptech Airtech, Naroda</p>
            </div>
            <p className="ml-auto text-[8px] font-bold text-[#1a1a1a]">13.07 km</p>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-2 flex justify-around border-t border-[#f0f0f0] pt-2">
          {['Home', 'Trips', 'Bookings', 'Alert', 'More'].map((item) => (
            <p key={item} className={`text-[7px] font-semibold ${item === 'Home' ? 'text-[#FF3E1D]' : 'text-[#bbb]'}`}>{item}</p>
          ))}
        </div>
      </div>
    </div>

    {/* Floating Monthly Earnings card */}
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -left-16 top-[18%] z-20 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
    >
      <p className="text-[9px] font-semibold text-[#aaa]">Monthly Earnings</p>
      <p className="text-[18px] font-extrabold tracking-tight text-[#1a1a1a]">₹50,000</p>
      <span className="text-[10px] font-bold text-green-500">+12%</span>
    </motion.div>

    {/* Floating New Trip Request card */}
    <motion.div
      animate={{ y: [0, 6, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      className="absolute -right-10 bottom-[12%] z-20 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF3E1D]">
        <span className="text-[12px] text-white font-bold">⇌</span>
      </div>
      <div>
        <p className="text-[10px] font-bold text-[#1a1a1a]">New Trip Request</p>
        <p className="text-[9px] text-[#aaa]">Mumbai to Pune • 148km</p>
      </div>
    </motion.div>
  </div>
);

// ── Main Section ───────────────────────────────────────────────
const DriverPartnerSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 md:py-24">
      {/* Subtle top-left glow */}
      <div className="pointer-events-none absolute -left-20 top-0 h-[360px] w-[360px] rounded-full bg-[#FF3E1D]/6 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-16 md:grid-cols-2">

        {/* ── Left Content ── */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <span className="inline-flex w-fit items-center rounded-full border border-[#FF3E1D]/30 bg-[#FFF0EE] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF3E1D]">
            For Driver Partners
          </span>

          {/* Heading */}
          <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1a1a1a] md:text-[52px]">
            Become an Intercity{' '}
            <span className="text-[#FF3E1D]">Cab Driver Partner</span>
          </h1>

          {/* Subtext */}
          <p className="max-w-[460px] text-[15px] leading-relaxed text-[#7a7472]">
            Join AAVORide as a driver partner and earn more with intercity and
            outstation cab trips, flexible timings, secure payouts, and 24/7
            support
          </p>

          {/* Feature pills */}
          <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
            {features.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-1"
              >
                <Icon className="h-5 w-5 text-[#FF3E1D]" strokeWidth={1.8} />
                <p className="text-[14px] font-bold text-[#1a1a1a]">{title}</p>
                <p className="text-[13px] text-[#7a7472]">{description}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            {/* Google Play */}
            <a
              href="#"
              className="flex items-center gap-3 rounded-full bg-[#1a1a1a] px-5 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 20.5v-17c0-.83 1-.92 1.4-.43l13 8.5a.5.5 0 0 1 0 .86l-13 8.5C4 21.42 3 21.33 3 20.5z" />
              </svg>
              <div>
                <p className="text-[9px] font-medium text-white/70">Get it on</p>
                <p className="text-[14px] font-bold leading-none">Google Play</p>
              </div>
            </a>

            {/* App Store */}
            <a
              href="#"
              className="flex items-center gap-3 rounded-full bg-[#1a1a1a] px-5 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <p className="text-[9px] font-medium text-white/70">Download on the</p>
                <p className="text-[14px] font-bold leading-none">App Store</p>
              </div>
            </a>
          </motion.div>
        </motion.div>

        {/* ── Right Phone Mockup ── */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center md:justify-end"
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
};

export default DriverPartnerSection;
