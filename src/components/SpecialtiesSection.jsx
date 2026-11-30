import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Stethoscope, Sparkles } from "lucide-react";
import {
  BlurText,
  MagneticButton,
  SpotlightCard,
} from "./ReactBitsPrimitives";
import { SPECIALTIES } from "../data/arumeData";

export default function SpecialtiesSection({ onSelectPreBooking }) {
  const prefersReducedMotion = useReducedMotion();

  const handleConsultSpecialty = (spec, treatment = "") => {
    onSelectPreBooking({
      specialty: spec.title,
      treatment,
      professional: spec.professionals.join(" / "),
    });
    const el = document.getElementById("turnos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="especialidades"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Aura cálida de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 w-[480px] h-[480px] rounded-full bg-[#C4A998]/18 blur-[120px]"
      />

      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        {/* Encabezado editorial */}
        <div className="flex flex-col min-[900px]:flex-row min-[900px]:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#9E816F] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Especialidades & Protocolos</span>
            </span>

            <BlurText
              text="Médicas y profesionales en cada área"
              className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-[#261F1C]"
            />
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <p className="text-sm sm:text-[15px] text-[#63564F] max-w-[40ch] sm:text-right leading-relaxed">
              Seleccioná cualquier tratamiento para preconfigurar tu consulta
              directa con la profesional correspondiente.
            </p>
            <MagneticButton
              href="#turnos"
              className="px-6 py-3 bg-[#261F1C] text-[#FBF9F6] text-xs font-medium tracking-[0.04em] hover:bg-[#3A302B]"
            >
              <span>Agendar consulta</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Grilla de SpotlightCards */}
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1100px]:grid-cols-3 gap-6">
          {SPECIALTIES.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="w-9 h-9 rounded-full bg-[#F2EAE1] flex items-center justify-center text-xs font-medium text-[#261F1C]">
                      0{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleConsultSpecialty(spec)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9E816F] hover:text-[#261F1C] transition-colors cursor-pointer"
                    >
                      <span>Turnos</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="font-editorial text-3xl text-[#261F1C] mb-2">
                    {spec.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-[#63564F] mb-6 pb-5 border-b border-[#261F1C]/10">
                    <Stethoscope className="w-3.5 h-3.5 text-[#9E816F] shrink-0" />
                    <span>
                      <strong className="font-medium text-[#261F1C]">
                        {spec.professionals.join(" · ")}
                      </strong>
                      {spec.instagram ? ` (${spec.instagram})` : ""}
                    </span>
                  </div>

                  {/* Chips de tratamientos reales */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {spec.treatments.map((treatment) => (
                      <button
                        key={treatment}
                        type="button"
                        onClick={() => handleConsultSpecialty(spec, treatment)}
                        className="px-3 py-1.5 rounded-full bg-[#F2EAE1]/85 hover:bg-[#C4A998] hover:text-[#FBF9F6] text-xs text-[#261F1C] transition-colors cursor-pointer text-left"
                      >
                        {treatment}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleConsultSpecialty(spec)}
                  className="w-full py-3 rounded-full border border-[#261F1C]/15 hover:bg-[#261F1C] hover:text-[#FBF9F6] text-xs font-medium tracking-[0.03em] transition-colors cursor-pointer"
                >
                  Consultar por {spec.title} →
                </button>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}