import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { BlurText } from "./ReactBitsPrimitives";
import { FAQS } from "../data/arumeData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="preguntas"
      className="py-24 md:py-32 bg-[#F2EAE1]/45 border-t border-[#261F1C]/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 min-[900px]:grid-cols-12 gap-12 min-[900px]:gap-16 items-start">
        <div className="min-[900px]:col-span-5">
          <p className="text-xs tracking-[0.18em] uppercase text-[#9E816F] mb-4">
            Información al Paciente
          </p>
          <BlurText
            text="Preguntas frecuentes"
            className="font-editorial text-4xl sm:text-5xl leading-[1.06] text-[#261F1C] mb-6"
          />
          <p className="text-[15px] leading-relaxed text-[#63564F] max-w-[38ch]">
            Respuestas claras sobre nuestras especialidades médicas,
            protocolos en gabinete y atención en Pergamino.
          </p>
        </div>

        <div className="min-[900px]:col-span-7 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "bg-[#FBF9F6] border-[#C4A998]"
                    : "bg-[#FBF9F6]/70 border-[#261F1C]/10 hover:border-[#C4A998]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-6 sm:p-7 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <span className="font-editorial text-2xl sm:text-[26px] leading-snug text-[#261F1C]">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#261F1C] text-[#FBF9F6]"
                        : "bg-[#F2EAE1] text-[#261F1C]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-7 pt-0">
                        <p className="text-[15px] leading-relaxed text-[#63564F]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}