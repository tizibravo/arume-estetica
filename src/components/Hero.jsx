import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { MagneticButton, LUXURY_EASE } from "./ReactBitsPrimitives";
import { CLINIC_INFO, HERO_TABS } from "../data/arumeData";

export default function Hero({ onSelectPreBooking, introFinished = true }) {
  const [activeTabId, setActiveTabId] = useState(HERO_TABS[0].id);
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const currentTab =
    HERO_TABS.find((tab) => tab.id === activeTabId) || HERO_TABS[0];

  const canAnimate = prefersReducedMotion || introFinished;

  const handleQuickConsult = (treatmentName) => {
    onSelectPreBooking({
      specialty: currentTab.focus,
      treatment: treatmentName,
      professional: "",
    });
    const el = document.getElementById("turnos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[90vh] w-full flex items-end overflow-hidden bg-[#261F1C]"
    >
      {/* Imagen con entrada Ken Burns + Parallax al scrollear */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <motion.img
          initial={prefersReducedMotion ? false : { scale: 1.16 }}
          animate={canAnimate ? { scale: 1.03 } : { scale: 1.16 }}
          transition={{ duration: 1.7, ease: LUXURY_EASE }}
          src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="Atención profesional en Arumé Estética y Medicina"
          className="w-full h-full object-cover object-center opacity-88 will-change-transform"
        />
      </motion.div>

      {/* Velo cálido y oscuro abajo a la izquierda */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(28deg, rgba(24, 18, 15, 0.92) 0%, rgba(24, 18, 15, 0.56) 48%, rgba(196, 169, 152, 0.18) 100%)",
        }}
      />

      {/* Aura ambiental cálida */}
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -bottom-24 left-1/4 w-[460px] h-[460px] rounded-full bg-[#C4A998]/24 blur-[120px]"
      />

      {/* Contenido inferior sincronizado con el fin de la cortina */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-12 pt-36 pb-12 md:pb-16 grid grid-cols-1 min-[900px]:grid-cols-12 gap-10 items-end"
      >
        <div className="min-[900px]:col-span-7 text-[#FBF9F6]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, delay: 0.05, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBF9F6]/12 backdrop-blur-md border border-[#FBF9F6]/20 text-xs tracking-[0.14em] uppercase text-[#E6D5C7] mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C4A998]" />
            <span>
              {CLINIC_INFO.tagline} · {CLINIC_INFO.address}
            </span>
          </motion.div>

          <h1 className="font-editorial text-[44px] sm:text-[60px] lg:text-[70px] leading-[1.03] tracking-[-0.02em] mb-6">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { y: "105%", opacity: 0 }
                }
                animate={
                  canAnimate
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
                className="block"
              >
                Medicina{" "}
                <span className="italic font-normal text-[#E6D5C7]">
                  estética
                </span>
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { y: "105%", opacity: 0 }
                }
                animate={
                  canAnimate
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0 }
                }
                transition={{ duration: 0.85, delay: 0.26, ease: LUXURY_EASE }}
                className="block"
              >
                y bienestar integral
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.4, ease: LUXURY_EASE }}
            className="text-[15px] sm:text-base font-light leading-relaxed text-[#FBF9F6]/88 max-w-[50ch] mb-9"
          >
            {CLINIC_INFO.bio}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.52, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#turnos"
              className="px-7 py-3.5 bg-[#FBF9F6] text-[#261F1C] text-sm font-medium hover:bg-[#F2EAE1] shadow-lg"
            >
              <span>Quiero un turno</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href="#especialidades"
              className="px-6 py-3.5 rounded-full border border-[#FBF9F6]/30 text-sm text-[#FBF9F6] hover:bg-[#FBF9F6]/10 transition-colors"
            >
              Explorar especialidades
            </a>
          </motion.div>
        </div>

        {/* Derecha: Tarjeta flotante */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 34, scale: 0.96 }
          }
          animate={
            canAnimate
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 34, scale: 0.96 }
          }
          transition={{ duration: 0.9, delay: 0.32, ease: LUXURY_EASE }}
          className="min-[900px]:col-span-5 rounded-3xl bg-[#FBF9F6]/95 backdrop-blur-xl text-[#261F1C] p-6 sm:p-7 shadow-[0_28px_75px_-15px_rgba(0,0,0,0.48)] border border-[#FBF9F6]"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] tracking-[0.16em] uppercase text-[#63564F]">
              Explorador de protocolos
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#F2EAE1] text-[11px] font-medium text-[#261F1C]">
              {currentTab.count}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de atención"
            className="grid grid-cols-3 p-1 rounded-full bg-[#F2EAE1] mb-5"
          >
            {HERO_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative py-2 text-xs font-medium tracking-[0.04em] rounded-full transition-colors cursor-pointer z-10 ${
                    isActive
                      ? "text-[#261F1C]"
                      : "text-[#63564F] hover:text-[#261F1C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="heroActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#FBF9F6] shadow-sm -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentTab.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
          >
            <p className="font-editorial italic text-xl text-[#63564F] mb-3">
              {currentTab.focus}
            </p>

            <ul className="space-y-1.5">
              {currentTab.items.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => handleQuickConsult(item)}
                    className="w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-left text-[13px] text-[#261F1C] hover:bg-[#F2EAE1] transition-colors cursor-pointer group"
                  >
                    <span>{item}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#9E816F] group-hover:text-[#261F1C] group-hover:translate-x-0.5 transition-all">
                      Turno
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="pt-4 mt-4 border-t border-[#261F1C]/10 flex items-center justify-between text-[11px] text-[#63564F]">
            <span>Atención personalizada en gabinete</span>
            <span className="font-medium text-[#261F1C]">
              {CLINIC_INFO.address}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}