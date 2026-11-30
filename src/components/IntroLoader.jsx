import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { LUXURY_EASE } from "./ReactBitsPrimitives";
import { CLINIC_INFO } from "../data/arumeData";

export default function IntroLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    document.body.style.overflow = "";

    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    const hideTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1350);

    return () => {
      clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="arume-intro-curtain"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] bg-[#261F1C] text-[#FBF9F6] flex flex-col items-center justify-center px-6 select-none pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.35, scale: 1.1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute w-[320px] h-[320px] rounded-full bg-[#B49782] blur-[110px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <svg
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-24 h-24 text-[#B49782] mb-6"
            >
              <motion.circle
                cx="50"
                cy="50"
                r="47.5"
                stroke="currentColor"
                strokeWidth="1.4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="41.5"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeOpacity="0.85"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 0.8, delay: 0.08, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M41.5 22.5H51.5L73.5 72.5H78.5V74H61V72.5H64.5L47.5 33.5L41.5 22.5Z"
                fill="#FBF9F6"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M48 44.5C38.5 44.5 36.5 52 33 61.5C30.2 69 25.5 72.2 18.5 72.5V74H35.5V72.5H31.8C36.8 70.5 39.2 64.5 41.2 57.5C43 51.2 44.8 46.8 48 46V44.5Z"
                fill="#FBF9F6"
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: LUXURY_EASE }}
              />
            </svg>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45, ease: LUXURY_EASE }}
                className="font-editorial text-3xl sm:text-4xl tracking-[0.22em] uppercase text-[#FBF9F6]"
              >
                {CLINIC_INFO.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65, ease: "easeOut" }}
              className="text-[11px] tracking-[0.26em] uppercase text-[#B49782] mt-2"
            >
              {CLINIC_INFO.subtitle} · Pergamino
            </motion.p>

            <div className="w-36 h-[1px] bg-[#FBF9F6]/15 mt-7 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.2, ease: LUXURY_EASE }}
                className="w-full h-full bg-[#B49782]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}