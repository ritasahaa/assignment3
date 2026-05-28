'use client';

import { motion } from 'framer-motion';
import {
  CreditCard,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Handshake,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: '0% Commission',
    description:
      'Keep more of what you earn with transparent payouts and no hidden fees.',
  },
  {
    icon: IndianRupee,
    title: 'Your Rate',
    description:
      'Decide your own KM pricing with complete flexibility. You are in control.',
  },
  {
    icon: MapPin,
    title: 'More Outstation Trips',
    description:
      'Get more long-distance ride opportunities daily for higher ticket sizes.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure',
    description:
      'Your safety and support are always our priority with 24/7 assistance.',
  },
  {
    icon: Handshake,
    title: 'Made for Partners',
    description:
      'Built specially for drivers and travel partners to thrive in the modern economy.',
  },
  {
    icon: TrendingUp,
    title: 'Earn More With Every Ride',
    description:
      'Get daily bonuses, extra rewards, and exclusive benefits designed specially for dedicated driver partners.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(255,62,29,0.10)' }}
    className="group relative flex flex-col gap-5 rounded-[20px] border border-[#f0f0f0] bg-white p-7 shadow-[0_4px_24px_rgba(31,27,24,0.06)] transition-shadow duration-300"
  >
    {/* subtle top-left red glow on hover */}
    <div className="pointer-events-none absolute -left-3 -top-3 h-24 w-24 rounded-full bg-[#FF3E1D]/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

    {/* Icon bubble */}
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0EE]">
      <Icon className="h-5 w-5 text-[#FF3E1D]" strokeWidth={1.8} />
    </div>

    <div className="flex flex-col gap-2">
      <h3 className="text-[17px] font-bold leading-snug tracking-[-0.02em] text-[#1a1a1a]">
        {title}
      </h3>
      <p className="text-[14px] leading-relaxed text-[#7a7472]">{description}</p>
    </div>
  </motion.div>
);

const PartnersSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 md:py-28">
      {/* Background top-right glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#FF3E1D]/8 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-[#FF3E1D]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1080px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center gap-4 text-center"
        >
          {/* Badge */}
          <span className="inline-flex items-center rounded-full bg-[#FFF0EE] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF3E1D]">
            AAVORide Partners
          </span>

          {/* Heading */}
          <h2 className="max-w-[680px] text-[38px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1a1a1a] md:text-[52px]">
            Drive More. Earn More.{' '}
            <br className="hidden md:block" />
            Partner With{' '}
            <span className="text-[#FF3E1D]">AAVORide Partner.</span>
          </h2>

          {/* Subtext */}
          <p className="max-w-[480px] text-[15px] leading-relaxed text-[#7a7472]">
            Flexible earning opportunities with full transparency, safety, and
            better outstation trips.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
