import React from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Users,
  Download,
  Star,
  Languages,
  MapPin,
  Car,
} from "lucide-react";
import { heroFeatures, phoneImages, avatarImages } from "../../data/mockData";
import Navbar from "./Navbar";

const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden pt-4 sm:pt-5 md:pt-6 pb-[320px] sm:pb-[280px] md:pb-[220px] lg:pb-[290px]"
      id="home"
    >
      <div className="mx-auto w-full max-w-[1268px] px-[clamp(20px,4.8vw,40px)] md:px-[clamp(28px,4.8vw,48px)] relative">
        <Navbar />
        <div className="relative grid gap-10 pb-10 pt-10 md:gap-12 md:pt-12 lg:grid-cols-[minmax(0,548px)_minmax(0,1fr)] lg:items-center lg:gap-[34px] lg:pb-12 lg:pt-[64px] xl:gap-[52px]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative z-10 max-w-[580px] lg:pb-8 lg:pt-2"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,62,29,0.18)] bg-[rgba(255,62,29,0.08)] px-4 py-2 text-[11px] font-semibold tracking-normal text-[#E63A1A] shadow-[0_10px_20px_rgba(255,62,29,0.04)]">
              <BadgeCheck className="h-[15px] w-[15px]" />
              <span>TRUSTED MOBILITY PARTNER PLATFORM</span>
            </div>
            <h1 className="mt-7 text-[clamp(2.35rem,9vw,4.25rem)] font-extrabold leading-[0.96] tracking-[-0.06em] text-[#1A1C1D]">
              Drive with
              <span className="mt-1 block font-[800] text-[58px] leading-[58px] tracking-[-1.6px] align-middle text-[#FF3E1D]">
                AAVORide Partner .
              </span>
              <span className="whitespace-nowrap">Earn Without Limits</span>
            </h1>

            <p className="font-semibold text-[24px] leading-[58px] tracking-[0px] align-middle">
              Driver, Agency & Car Owner Earning App
            </p>
        
            <p className="mt-7 max-w-[540px] text-[16px] leading-[1.9] text-[#6f6966] sm:text-[17px] sm:leading-[2]">
              Earn daily with outstation rides, intercity trips, fleet
              management, and flexible driving opportunities across India.{" "}
            </p>
            <div className="mt-9 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF3E1D] px-7 py-[15px] text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_38px_rgba(255,62,29,0.26)] w-full min-w-[146px] sm:w-auto">
                <span>Start Earning Today</span>
              </button>
            </div>
          </motion.div>

          {/* Right - Phone Mockups */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="relative z-10 mx-auto flex w-full min-w-0 items-center justify-center lg:max-w-none lg:justify-self-end lg:justify-end xl:min-w-[724px]"
          >
            <div
              className="relative mx-auto w-full"
              style={{ maxWidth: "724px" }}
            >
              <div
                className="relative mx-auto w-full overflow-visible"
                style={{ aspectRatio: "565.94 / 526.79" }}
              >
                <div className="absolute inset-0 z-0 rounded-full opacity-40 blur-[80px] bg-[rgba(255,62,29,0.15)]" />
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
                  fill="none"
                  viewBox="0 0 566 527"
                >
                  <circle
                    cx="280"
                    cy="261"
                    r="133"
                    stroke="rgba(255,62,29,0.08)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="280"
                    cy="261"
                    r="183"
                    stroke="rgba(255,62,29,0.06)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="280"
                    cy="261"
                    r="233"
                    stroke="rgba(255,62,29,0.04)"
                    strokeWidth="0.8"
                    opacity="0.55"
                  />
                  <g transform="translate(210 8)">
                    <path
                      d="M15 0.3C2.8 15.6-13 48.1 21 55.5C55 62.8 76.1 62 82.4 60.7C98.9 60.6 120.7 71.8 75.8 117.7C30.9 163.7 85.9 151.4 119 139.5"
                      stroke="#FF3E1D"
                      strokeDasharray="3.5 5.5"
                      strokeLinecap="round"
                      strokeWidth="1.45"
                      opacity="0.9"
                    />
                  </g>
                  <g transform="translate(419.8 271.4)">
                    <path
                      d="M117.4 0.3C128 16.7 140.6 50.6 106 54.6C71.4 58.6 50.5 55.7 44.4 53.8C28 52 5.2 61 45.4 111.2C85.5 161.3 32 143.7 0.2 128.6"
                      stroke="#FF3E1D"
                      strokeDasharray="3.5 5.5"
                      strokeLinecap="round"
                      strokeWidth="1.45"
                      opacity="0.85"
                    />
                  </g>
                </svg>
                <div className="pointer-events-none absolute bottom-[4%] left-1/2 z-[2] h-[46px] w-[72%] -translate-x-1/2 rounded-[50%] bg-[rgba(31,27,24,0.09)] blur-[28px]" />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute z-[15] text-[#FF3E1D]"
                  style={{
                    left: "39.75%",
                    top: "1.58%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <Car className="h-[22px] w-[22px] -rotate-45" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute z-[15] text-[#FF3E1D]"
                  style={{
                    left: "94.9%",
                    top: "51.56%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <MapPin className="h-[22px] w-[22px]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="absolute z-10"
                  style={{ left: "39.58%", top: "3.42%", width: "49.65%" }}
                >
                  <img
                    alt="AAVORide branding"
                    loading="eager"
                    className="h-auto w-full select-none drop-shadow-[0_28px_48px_rgba(31,27,24,0.2)]"
                    src={phoneImages.phone2}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute z-20"
                  style={{ left: "1.59%", top: "4.56%", width: "55.66%" }}
                >
                  <img
                    alt="AAVORide booking"
                    loading="eager"
                    className="h-auto w-full select-none drop-shadow-[0_28px_48px_rgba(31,27,24,0.2)]"
                    src={phoneImages.phone1}
                  />
                </motion.div>
                {/* Floating Badges */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute z-40"
                  style={{ left: "63.6%", top: "6.45%" }}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex h-[42px] items-center rounded-[12px] border border-[rgba(255,62,29,0.14)] bg-white py-0 pl-[30px] pr-[16px] shadow-[0_8px_22px_rgba(31,27,24,0.08)]"
                  >
                    <div className="absolute -left-[8px] top-1/2 flex h-[28px] w-[28px] -translate-y-1/2 items-center justify-center rounded-[7px] border border-[rgba(255,62,29,0.14)] bg-white text-[#FF3E1D] shadow-[0_6px_14px_rgba(31,27,24,0.06)]">
                      <Star className="h-[14px] w-[14px]" />
                    </div>
                    <span className="whitespace-nowrap text-[13px] font-bold leading-none text-[#5a534f]">
                      4.9 Rating
                    </span>
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.0 }}
                  className="absolute z-40"
                  style={{ left: "0%", top: "70.8%" }}
                >
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.3,
                    }}
                    className="flex max-w-[210px] items-center gap-[12px] rounded-[12px] border border-[rgba(255,62,29,0.14)] bg-white px-[13px] py-[12px] shadow-[0_10px_24px_rgba(31,27,24,0.09)]"
                  >
                    <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[7px] border border-[rgba(255,62,29,0.24)] bg-white text-[#FF3E1D]">
                      <Languages className="h-[16px] w-[16px]" />
                    </div>
                    <div className="leading-[1.1]">
                      <p className="text-[11px] font-semibold text-[#3f3935]">
                        Language-Based
                      </p>
                      <p className="mt-[2px] text-[11px] font-semibold text-[#3f3935]">
                        Driver Matching
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute z-40"
                  style={{ left: "57.25%", top: "80.49%" }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.6,
                    }}
                    className="flex items-center gap-[12px] rounded-[12px] border border-[rgba(255,62,29,0.14)] bg-white px-[14px] py-[12px] shadow-[0_12px_26px_rgba(31,27,24,0.1)]"
                  >
                    <div className="relative h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full border-[2px] border-[rgba(255,62,29,0.24)]">
                      <img
                        alt="Recent booking"
                        loading="lazy"
                        className="h-full w-full object-cover"
                        src={avatarImages[1]}
                      />
                    </div>
                    <div className="leading-[1.1]">
                      <p className="text-[11.5px] font-bold text-[#FF3E1D]">
                        Delhi - jaipur
                      </p>
                      <p className="mt-[3px] text-[11.5px] font-medium text-[#342f2b]">
                        Booked 2 mins ago
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="absolute left-1/2 top-[76%] -translate-x-1/2 z-30 pointer-events-none">
          <img src="/human.png" alt="AAVORide" className="w-[447px] h-[447px] object-contain mx-auto block" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
