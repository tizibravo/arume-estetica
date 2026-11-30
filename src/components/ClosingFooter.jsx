import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import ArumeMonogram from "./ArumeMonogram";
import { BlurText, MagneticButton } from "./ReactBitsPrimitives";
import { CLINIC_INFO, buildWhatsAppLink } from "../data/arumeData";

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ClosingFooter() {
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  const generalWhatsApp = buildWhatsAppLink(
    "Hola Arumé, quisiera realizar una consulta sobre sus tratamientos."
  );

  useEffect(() => {
    const handleScroll = () => {
      const passedHero = window.scrollY > 520;
      const turnosEl = document.getElementById("turnos");
      let nearTurnos = false;

      if (turnosEl) {
        const rect = turnosEl.getBoundingClientRect();
        nearTurnos = rect.top < window.innerHeight * 0.7 && rect.bottom > 120;
      }

      setShowFloatingBtn(passedHero && !nearTurnos);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Bloque de cierre editorial + Mapa de ubicación */}
      <section className="px-4 sm:px-8 py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto rounded-[2.25rem] bg-[#261F1C] text-[#FBF9F6] px-6 sm:px-14 py-16 md:py-24 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="ambient-orb pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full bg-[#C4A998]/22 blur-[130px]"
          />

          <div className="relative z-10 grid grid-cols-1 min-[900px]:grid-cols-12 gap-12 items-center">
            {/* Izquierda: Llamado a la acción */}
            <div className="min-[900px]:col-span-7">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBF9F6]/10 text-xs tracking-[0.16em] uppercase text-[#E6D5C7] mb-6">
                <MapPin className="w-3.5 h-3.5 text-[#C4A998]" />
                <span>
                  {CLINIC_INFO.address} · {CLINIC_INFO.city}
                </span>
              </span>

              <BlurText
                text="Consultá con nuestro equipo médico y profesional"
                className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#FBF9F6] mb-6"
              />

              <p className="text-[15px] sm:text-base font-light leading-relaxed text-[#FBF9F6]/80 max-w-[50ch] mb-9">
                Te orientamos según el tratamiento facial, corporal o médico
                que estés buscando para coordinar tu próxima visita en
                gabinete.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-[#FBF9F6] text-[#261F1C] text-sm font-medium hover:bg-[#F2EAE1]"
                >
                  <MessageCircle className="w-4 h-4 text-[#9E816F]" />
                  <span>Escribir por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>

                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-full border border-[#FBF9F6]/25 text-sm text-[#FBF9F6] hover:bg-[#FBF9F6]/10 transition-colors"
                >
                  Abrir en Google Maps
                </a>
              </div>
            </div>

            {/* Derecha: Mapa embebido de Castelli 145 */}
            <div className="min-[900px]:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#FBF9F6]/15 bg-[#1B1512] aspect-[4/3] relative shadow-2xl">
                <iframe
                  title="Ubicación Arumé Estética y Medicina - Castelli 145, Pergamino"
                  src="https://maps.google.com/maps?q=Castelli%20145,%20Pergamino,%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 opacity-90 contrast-[0.96] sepia-[0.18]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-3 left-3 right-3 px-4 py-2.5 rounded-2xl bg-[#261F1C]/90 backdrop-blur-md border border-[#FBF9F6]/15 flex items-center justify-between text-xs text-[#FBF9F6]">
                  <span>{CLINIC_INFO.address} · Pergamino</span>
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C4A998] hover:underline"
                  >
                    <span>Cómo llegar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="ubicacion"
        className="pt-12 pb-20 bg-[#FBF9F6] text-[#261F1C] border-t border-[#261F1C]/10"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-12 pb-14 border-b border-[#261F1C]/10">
            <div className="min-[900px]:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <ArumeMonogram className="w-9 h-9 text-[#261F1C]" />
                <div>
                  <span className="font-editorial text-2xl tracking-[0.16em] uppercase block leading-none">
                    {CLINIC_INFO.name}
                  </span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#63564F]">
                    {CLINIC_INFO.subtitle}
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#63564F] max-w-[40ch]">
                {CLINIC_INFO.bio}
              </p>
            </div>

            <div className="min-[900px]:col-span-2">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#9E816F] mb-4">
                Navegación
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#especialidades"
                    className="hover:text-[#9E816F] transition-colors"
                  >
                    Especialidades
                  </a>
                </li>
                <li>
                  <a
                    href="#objetivos"
                    className="hover:text-[#9E816F] transition-colors"
                  >
                    Aparatología
                  </a>
                </li>
                <li>
                  <a
                    href="#protocolos"
                    className="hover:text-[#9E816F] transition-colors"
                  >
                    Protocolos
                  </a>
                </li>
                <li>
                  <a
                    href="#equipo"
                    className="hover:text-[#9E816F] transition-colors"
                  >
                    Equipo
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-[900px]:col-span-3">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#9E816F] mb-4">
                Dirección
              </p>
              <p className="text-sm font-medium text-[#261F1C] mb-1">
                {CLINIC_INFO.address}
              </p>
              <p className="text-sm text-[#63564F] mb-3">{CLINIC_INFO.city}</p>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#261F1C] underline underline-offset-4 decoration-[#C4A998] hover:decoration-[#261F1C]"
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="min-[900px]:col-span-2">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#9E816F] mb-4">
                Contacto
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#turnos"
                    className="inline-flex items-center gap-1.5 hover:text-[#9E816F] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9E816F]" />
                    <span>Turnos online</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#9E816F] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#9E816F]" />
                    <span>{CLINIC_INFO.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#63564F]">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.name} ·{" "}
              {CLINIC_INFO.subtitle}. Todos los derechos reservados.
            </p>
            <p>{CLINIC_INFO.address} · Pergamino</p>
          </div>
        </div>
      </footer>

      {/* Botón flotante inteligente (lleva al configurador de turnos) */}
      <AnimatePresence>
        {showFloatingBtn && (
          <motion.a
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            href="#turnos"
            aria-label="Solicitar turno"
            className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#261F1C] text-[#FBF9F6] text-xs font-medium tracking-[0.04em] shadow-[0_14px_35px_-8px_rgba(38,31,28,0.45)] hover:bg-[#3A302B] hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-4 h-4 text-[#C4A998]" />
            <span>Quiero un turno</span>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}