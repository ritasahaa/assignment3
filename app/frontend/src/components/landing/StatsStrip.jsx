import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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
            {stats.map((stat) => (
              <div key={stat.label} className="glass-panel-soft flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 max-md:h-[148px] max-md:w-full max-md:rounded-[32px] max-md:p-6 md:rounded-[28px] md:px-7 md:py-7">
                <p className="text-[28px] font-extrabold leading-none tracking-[-0.05em] text-[#FF3E1D] sm:text-[32px] md:text-[42px]">
                  <CountUp end={stat.value} decimal={stat.decimal} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-[14px] font-medium leading-snug text-[#66605c] sm:text-[15px]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsStrip;
