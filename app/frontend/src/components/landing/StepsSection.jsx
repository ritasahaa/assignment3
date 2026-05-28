'use client';

import { motion } from 'framer-motion';
import { ClipboardEdit, FileUp, ClipboardCheck, Car } from 'lucide-react';

const steps = [
  {
    icon: ClipboardEdit,
    title: 'Register',
    description: 'Quick sign-up with basic details',
    delay: 0,
  },
  {
    icon: FileUp,
    title: 'Upload Docs',
    description: 'Submit KYC & vehicle papers',
    delay: 0.15,
  },
  {
    icon: ClipboardCheck,
    title: 'Get Verified',
    description: 'Fast 24h background verification',
    delay: 0.3,
  },
  {
    icon: Car,
    title: 'Start Driving',
    description: 'Accept trips and earn instantly',
    delay: 0.45,
  },
];

const StepsSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-28">
      {/* Left pink glow — exactly like image */}
      <div className="pointer-events-none absolute -left-24 top-0 h-full w-[380px] bg-gradient-to-r from-[#FF3E1D]/10 via-[#FF3E1D]/5 to-transparent" />

      <div className="relative mx-auto max-w-[1080px]">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <h2 className="text-[36px] font-extrabold leading-tight tracking-[-0.03em] text-[#1a1a1a] md:text-[48px]">
            Start Your Journey in{' '}
            <span className="text-[#FF3E1D]">4 Steps</span>
          </h2>
          <p className="max-w-[540px] text-[15px] leading-relaxed text-[#7a7472]">
            We provide the tools and connections to help professional partners
            build a sustainable business with complete freedom.
          </p>
        </motion.div>

        {/* ── Steps Row ── */}
        <div className="relative grid grid-cols-2 gap-y-12 md:grid-cols-4 md:gap-0">

          {/* Connecting dashed line — desktop only */}
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[38px] hidden h-[2px] md:block">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#FF3E1D]/40 via-[#FF3E1D]/20 to-[#FF3E1D]/40"
            />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: step.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center gap-4 text-center"
            >
              {/* Step number badge */}
              <div className="relative">
                {/* Pulse ring animation */}
                <motion.div
                  animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.4,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 rounded-full bg-[#FF3E1D]/30"
                />

                {/* Icon circle */}
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#FF3E1D] shadow-[0_12px_32px_rgba(255,62,29,0.35)]"
                >
                  <step.icon className="h-7 w-7 text-white" strokeWidth={1.8} />
                </motion.div>

                {/* Step number pill */}
                <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#FF3E1D] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                  {index + 1}
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col gap-1">
                <p className="text-[15px] font-bold tracking-[-0.01em] text-[#1a1a1a]">
                  {step.title}
                </p>
                <p className="max-w-[160px] text-[13px] leading-snug text-[#7a7472]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
