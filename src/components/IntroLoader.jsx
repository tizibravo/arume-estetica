import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { LUXURY_EASE } from "./ReactBitsPrimitives";
import { CLINIC_INFO } from "../data/arumeData";

export default function IntroLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      onComplete?.();
      return;
    }

    document.body.style.overflow = "hidden";

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1550);

    // Seguro anti-bloqueo: garantiza que el scroll se libere siempre en móvil
    const safetyUnlockTimer = setTimeout(() => {
      document.body.style.overflow = "";
      onComplete?.();
    }, 2500);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(safetyUnlockTimer);
      document.body.style.overflow = "";
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        onComplete?.();
      }}
    >
      {visible && (
        <motion.div
          key="arume-intro-curtain"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] bg-[#261F1C] text-[#FBF9F6] flex flex-col items-center justify-center px-6 select-none pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.35, scale: 1.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="pointer-events-none absolute w-[320px] h-[320px] rounded-full bg-[#C4A998] blur-[110px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-20 h-20 text-[#C4A998] mb-6"
            >
              <motion.circle
                cx="32"
                cy="32"
                r="30.5"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
              />
              <motion.circle
                cx="32"
                cy="32"
                r="27"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeOpacity="0.55"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.55 }}
                transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M19.5 45.5C24.2 44.2 27.6 38.4 30.8 29.2L34.2 18.5"
                stroke="#FBF9F6"
                strokeWidth="2.1"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.25, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M33.2 18.5L43.2 45.5M26.5 36.2H39.6"
                stroke="#FBF9F6"
                strokeWidth="2.4"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.4, ease: LUXURY_EASE }}
              />
            </svg>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.5, ease: LUXURY_EASE }}
                className="font-editorial text-3xl sm:text-4xl tracking-[0.22em] uppercase text-[#FBF9F6]"
              >
                {CLINIC_INFO.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.8, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72, ease: "easeOut" }}
              className="text-[11px] tracking-[0.26em] uppercase text-[#C4A998] mt-2"
            >
              {CLINIC_INFO.subtitle} · Pergamino
            </motion.p>

            <div className="w-36 h-[1px] bg-[#FBF9F6]/15 mt-7 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.35, ease: LUXURY_EASE }}
                className="w-full h-full bg-[#C4A998]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}