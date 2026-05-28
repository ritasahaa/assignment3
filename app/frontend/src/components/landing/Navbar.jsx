import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Users } from 'lucide-react';
import { navLinks } from '../../data/mockData';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'services', 'home'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Nav */}
      <div className="relative z-40 md:hidden">
        <div className="mx-auto w-full max-w-[428px]">
          <div className="mx-auto w-[calc(100%-8px)] rounded-full border border-[#f3f3f3] bg-white p-2 shadow-[0_18px_42px_rgba(31,27,24,0.1)]">
            <div className="grid grid-cols-[44px_1fr_44px] items-center">
              <button onClick={() => setMobileOpen(!mobileOpen)} className="flex h-11 w-11 items-center justify-center rounded-full text-[#2f3743] transition-colors hover:bg-[#f6f6f6]">
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <div className="text-center text-[32px] font-extrabold leading-none tracking-[-0.04em] text-[#FF3E1D]">AAVORide</div>
              <div className="h-11 w-11" />
            </div>
          </div>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="mt-2 overflow-hidden rounded-[30px] bg-white border border-[#f3f3f3] shadow-[0_18px_42px_rgba(31,27,24,0.1)]">
                <div className="px-6 pb-6 pt-7">
                  <div className="flex flex-col items-center gap-6 text-center">
                    {navLinks.map((link) => (
                      <button key={link.href} onClick={() => handleNavClick(link.href)} className={`relative whitespace-nowrap pb-[6px] text-[16px] font-semibold leading-none tracking-[-0.01em] transition-colors duration-300 hover:text-[#FF3E1D] ${activeSection === link.href ? 'text-[#FF3E1D] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#FF3E1D]' : 'text-[#564f4b]'}`}>
                        {link.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-8 border-t border-[#efefef] pt-6">
                    <button className="flex w-full items-center justify-center gap-2.5 text-[18px] font-extrabold tracking-[-0.02em] text-[#FF3E1D]">
                      <Users className="h-4 w-4" /><span>Become a Partner</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop Nav */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-40 hidden md:block">
        <div className="mx-auto flex max-w-[960px] items-center justify-between rounded-full border border-[#f3f3f3] bg-white/95 px-3 py-2 shadow-[0_18px_42px_rgba(31,27,24,0.1)] backdrop-blur-sm">
          <div className="pl-4 text-[28px] font-extrabold leading-none tracking-[-0.04em] text-[#FF3E1D]">AAVORide</div>
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <button key={link.href} onClick={() => handleNavClick(link.href)} className={`relative rounded-full px-5 py-2.5 text-[14px] font-semibold leading-none tracking-[-0.01em] transition-colors duration-300 hover:text-[#FF3E1D] ${activeSection === link.href ? 'text-[#FF3E1D]' : 'text-[#564f4b]'}`}>
                {link.label}
                {activeSection === link.href && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-1/2 h-[2px] w-[60%] -translate-x-1/2 rounded-full bg-[#FF3E1D]" />}
              </button>
            ))}
          </nav>
          <button className="rounded-full bg-[#FF3E1D] px-6 py-3 text-[13px] font-bold text-white shadow-[0_12px_24px_rgba(255,62,29,0.2)] transition-all duration-300 hover:shadow-[0_16px_32px_rgba(255,62,29,0.26)] hover:-translate-y-0.5">
            Join as a AAVORide Partner
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;
