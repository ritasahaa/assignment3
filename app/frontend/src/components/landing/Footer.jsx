'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'Become a Partner', href: '#partner' },
  { label: 'Blog', href: '#blog' },
  { label: 'FAQ', href: '#faq' },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#FFF0EE]/60 px-6 pt-16 pb-8">
      {/* Big watermark text */}
      <div className="pointer-events-none absolute bottom-16 left-0 right-0 flex items-end justify-center overflow-hidden">
        <span className="select-none text-[120px] font-extrabold leading-none tracking-[-0.04em] text-[#FF3E1D]/8 md:text-[180px]">
          AAVORide
        </span>
      </div>

      <div className="relative mx-auto max-w-[1080px]">
        {/* ── Top Grid ── */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.8fr_1fr_1.4fr]">

          {/* Col 1 — Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <div>
              <p className="text-[36px] font-extrabold leading-none tracking-[-0.04em] text-[#FF3E1D]">
                AAVORide
              </p>
              <p className="mt-1 text-[13px] text-[#7a7472]">
                Powered by AAVORide Premium Mobility.
              </p>
            </div>

            <p className="max-w-[340px] text-[14px] leading-relaxed text-[#7a7472]">
              Book affordable cabs with transparent pricing, verified drivers,
              and smooth rides across India. From quick city trips to
              long-distance journeys, AAVORide makes every ride stress-free and
              budget-friendly.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.05 * i }}
                  whileHover={{ scale: 1.12, backgroundColor: '#FF3E1D', color: '#fff' }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e0de] bg-white text-[#7a7472] shadow-sm transition-colors duration-200"
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Col 2 — Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <p className="text-[16px] font-bold tracking-[-0.01em] text-[#1a1a1a]">
              Quick Links
            </p>
            <ul className="flex flex-col gap-4">
              {quickLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.08 * i }}
                >
                  <a
                    href={link.href}
                    className="group flex items-center gap-1.5 text-[14px] text-[#7a7472] transition-colors duration-200 hover:text-[#FF3E1D]"
                  >
                    <span className="inline-block h-1 w-1 rounded-full bg-[#FF3E1D]/0 transition-all duration-200 group-hover:bg-[#FF3E1D]" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Col 3 — Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <p className="text-[16px] font-bold tracking-[-0.01em] text-[#1a1a1a]">
              Contact Us
            </p>

            <div className="flex flex-col gap-3">
              {/* Email card */}
              <motion.div
                whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(255,62,29,0.10)' }}
                className="flex items-center gap-4 rounded-2xl border border-[#f0f0f0] bg-white px-4 py-4 shadow-[0_2px_12px_rgba(31,27,24,0.06)] transition-shadow duration-300"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFF0EE]">
                  <Mail className="h-5 w-5 text-[#FF3E1D]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#aaa]">
                    Email Support
                  </p>
                  <p className="text-[14px] font-bold text-[#1a1a1a]">
                    support@aavoride.in
                  </p>
                </div>
              </motion.div>

              {/* HQ card */}
              <motion.div
                whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(255,62,29,0.10)' }}
                className="flex items-center gap-4 rounded-2xl border border-[#f0f0f0] bg-white px-4 py-4 shadow-[0_2px_12px_rgba(31,27,24,0.06)] transition-shadow duration-300"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFF0EE]">
                  <MapPin className="h-5 w-5 text-[#FF3E1D]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#aaa]">
                    Headquarter
                  </p>
                  <p className="text-[14px] font-bold text-[#1a1a1a]">
                    Ahmedabad, India
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Divider ── */}
        <div className="my-10 h-px w-full bg-[#e8e0de]/60" />

        {/* ── Bottom Bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <p className="text-center text-[13px] text-[#7a7472] md:text-left">
            © 2026 AAVORide Premium Mobility. All rights reserved. Driven by
            Excellence.
          </p>

          {/* AAVORide pill */}
          <div className="flex items-center gap-1.5 rounded-full border border-[#e8e0de] bg-white px-3 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF3E1D]" />
            <span className="text-[12px] font-bold text-[#1a1a1a]">AAVORide</span>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[13px] text-[#7a7472] transition-colors duration-200 hover:text-[#FF3E1D]"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
