import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, BadgeCheck, BarChart2, User } from 'lucide-react';
import { stats } from '../../data/mockData';

const CountUp = ({ end, decimal = false, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setCount(decimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, decimal]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsStrip = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.12 }} className="relative z-30">
      <div className="w-full border-t border-[#f1f1f1] bg-[#FFF1EF] py-8 md:py-11">
        <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {stats.map((stat, idx) => {
              const icons = [Star, BadgeCheck, BarChart2, User];
              const Icon = icons[idx] || Star;
              return (
                <div key={stat.label} className="glass-panel-soft flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 max-md:h-[148px] max-md:w-full max-md:rounded-[32px] max-md:p-6 md:rounded-[28px] md:px-7 md:py-7">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#FF3E1D] shadow-[0_6px_14px_rgba(31,27,24,0.06)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[16px] font-normal leading-[24px] tracking-[0px] align-middle text-[#201d1b]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {typeof stat.value === 'number' ? (
                        <CountUp end={stat.value} decimal={stat.decimal} suffix={stat.suffix} />
                      ) : (
                        <span>{stat.value}{stat.suffix || ''}</span>
                      )}
                    </p>
                    <p className="mt-1 text-[16px] font-normal leading-[24px] tracking-[0px] text-[#66605c]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsStrip;
