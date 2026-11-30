import { useState, useEffect } from "react";
import { Menu, X, MapPin, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import ArumeMonogram from "./ArumeMonogram";
import { MagneticButton } from "./ReactBitsPrimitives";
import { CLINIC_INFO } from "../data/arumeData";

export default function Navbar({ onSelectPreBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Especialidades", href: "#especialidades" },
    { label: "Aparatología", href: "#objetivos" },
    { label: "Protocolos", href: "#protocolos" },
    { label: "Equipo", href: "#equipo" },
  ];

  const handleTurnClick = () => {
    setMenuOpen(false);
    onSelectPreBooking({ specialty: "", treatment: "", professional: "" });
    const el = document.getElementById("turnos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4"
    >
      <div
        className={`max-w-[1320px] mx-auto px-5 sm:px-8 h-18 rounded-full transition-all duration-500 grid grid-cols-2 min-[900px]:grid-cols-3 items-center ${
          scrolled || menuOpen
            ? "bg-[#FBF9F6]/90 backdrop-blur-md text-[#261F1C] shadow-[0_12px_40px_-15px_rgba(38,31,28,0.14)] border border-[#261F1C]/10"
            : "bg-[#261F1C]/25 backdrop-blur-md text-[#FBF9F6] border border-[#FBF9F6]/20"
        }`}
      >
        {/* Izquierda: Enlaces */}
        <nav className="hidden min-[900px]:flex items-center gap-7 text-[13px] tracking-[0.03em]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 opacity-85 hover:opacity-100 transition-opacity group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C4A998] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Centro: Monograma y Marca */}
        <a
          href="#inicio"
          className="flex items-center gap-3 min-[900px]:justify-center group"
          aria-label="Arumé Estética y Medicina"
        >
          <ArumeMonogram className="w-8 h-8 transition-transform duration-500 group-hover:rotate-6" />
          <div className="flex flex-col leading-none">
            <span className="font-editorial text-2xl tracking-[0.16em] uppercase">
              {CLINIC_INFO.name}
            </span>
            <span className="text-[9px] tracking-[0.22em] uppercase opacity-75 mt-0.5">
              {CLINIC_INFO.subtitle}
            </span>
          </div>
        </a>

        {/* Derecha: Dirección + Magnetic CTA */}
        <div className="hidden min-[900px]:flex items-center justify-end gap-5">
          <a
            href="#ubicacion"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.05em] opacity-85 hover:opacity-100 transition-opacity"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C4A998]" />
            <span>{CLINIC_INFO.address}</span>
          </a>

          <MagneticButton
            onClick={handleTurnClick}
            className={`px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] transition-colors ${
              scrolled
                ? "bg-[#261F1C] text-[#FBF9F6] hover:bg-[#3B312C]"
                : "bg-[#FBF9F6] text-[#261F1C] hover:bg-[#F2EAE1]"
            }`}
          >
            <span>Quiero un turno</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Botón menú móvil */}
        <div className="flex min-[900px]:hidden justify-end">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-current/25"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="min-[900px]:hidden mt-2 rounded-3xl bg-[#FBF9F6]/95 backdrop-blur-xl text-[#261F1C] p-6 shadow-2xl border border-[#261F1C]/10 flex flex-col gap-5"
          >
            <nav className="flex flex-col divide-y divide-[#261F1C]/10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-editorial text-2xl py-3 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9E816F]" />
                </a>
              ))}
            </nav>

            <div className="pt-2 flex flex-col gap-3">
              <p className="text-xs text-[#63564F] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9E816F]" />
                {CLINIC_INFO.address} · {CLINIC_INFO.city}
              </p>
              <button
                type="button"
                onClick={handleTurnClick}
                className="w-full py-3.5 rounded-full bg-[#261F1C] text-[#FBF9F6] text-sm font-medium"
              >
                Quiero un turno →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}