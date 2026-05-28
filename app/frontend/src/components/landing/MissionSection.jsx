'use client';

import { motion } from 'framer-motion';
import { MapPin, Car, Building2, BadgeCheck } from 'lucide-react';

const cards = [
  {
    icon: MapPin,
    title: 'Driver',
    description: 'Maximized daily earnings with flexible shifts.',
    iconBg: 'bg-[#FF3E1D]',
    iconColor: 'text-white',
    size: 'large', // first card is bigger + red bg icon
    delay: 0,
  },
  {
    icon: Car,
    title: 'Vehicle Owner',
    description: 'Passive income with secure fleet management.',
    iconBg: 'bg-[#FFF0EE]',
    iconColor: 'text-[#FF3E1D]',
    size: 'normal',
    delay: 0.15,
  },
  {
    icon: Building2,
    title: 'Rental Agency',
    description: 'Scale operations with enterprise-grade tools.',
    iconBg: 'bg-[#FFF0EE]',
    iconColor: 'text-[#FF3E1D]',
    size: 'normal',
    delay: 0.3,
  },
];

const MissionSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-28">
      {/* Left pink glow */}
      <div className="pointer-events-none absolute -left-24 top-0 h-full w-[420px] bg-gradient-to-r from-[#FF3E1D]/10 via-[#FF3E1D]/5 to-transparent" />

      <div className="relative mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-14 md:grid-cols-2">

        {/* ── Left Content ── */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <span className="inline-flex w-fit items-center rounded-full border border-[#FF3E1D]/25 bg-[#FFF0EE] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF3E1D]">
            Our Mission
          </span>

          {/* Heading */}
          <h2 className="text-[38px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1a1a1a] md:text-[50px]">
            Empowering Drivers,{' '}
            <br />
            Vehicle Owners &{' '}
            <br />
            Rental Agencies
          </h2>

          {/* Description */}
          <p className="max-w-[480px] text-[15px] leading-relaxed text-[#7a7472]">
            AAVORide helps drivers, vehicle owners, and rental agencies earn
            more with outstation rides, intercity trips, fleet management tools,
            and reliable mobility services across India.
          </p>

          {/* Trusted badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-2.5 pt-2"
          >
            <BadgeCheck className="h-5 w-5 text-[#FF3E1D]" strokeWidth={2} />
            <span className="text-[14px] font-semibold text-[#1a1a1a]">
              Trusted by 10k+ Partners
            </span>
          </motion.div>
        </motion.div>

        {/* ── Right Cards ── */}
        <div className="flex flex-col gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: card.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -4,
                boxShadow: '0 16px_40px_rgba(255,62,29,0.10)',
              }}
              className={`flex items-start gap-4 rounded-2xl border border-[#f0f0f0] bg-white p-5 shadow-[0_4px_20px_rgba(31,27,24,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(255,62,29,0.10)] ${
                card.size === 'large' ? 'py-6' : ''
              }`}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: -6, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                className={`flex flex-shrink-0 items-center justify-center rounded-2xl ${card.iconBg} ${
                  card.size === 'large' ? 'h-14 w-14' : 'h-11 w-11'
                } shadow-[0_4px_16px_rgba(255,62,29,0.18)]`}
              >
                <card.icon
                  className={`${card.iconColor} ${
                    card.size === 'large' ? 'h-7 w-7' : 'h-5 w-5'
                  }`}
                  strokeWidth={1.8}
                />
              </motion.div>

              {/* Text */}
              <div className="flex flex-col gap-1">
                <p
                  className={`font-bold tracking-[-0.02em] text-[#1a1a1a] ${
                    card.size === 'large' ? 'text-[20px]' : 'text-[17px]'
                  }`}
                >
                  {card.title}
                </p>
                <p className="text-[14px] leading-snug text-[#7a7472]">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
