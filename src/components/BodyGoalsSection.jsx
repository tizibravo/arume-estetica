import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BlurText, SpotlightCard } from "./ReactBitsPrimitives";
import { BODY_GOALS } from "../data/arumeData";

export default function BodyGoalsSection({ onSelectPreBooking }) {
  const prefersReducedMotion = useReducedMotion();

  const handleSelectGoal = (goal) => {
    onSelectPreBooking({
      specialty: "Aparatología facial y corporal",
      treatment: `${goal.solution} (${goal.need})`,
      professional: "",
    });
    const el = document.getElementById("turnos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="objetivos"
      className="py-24 md:py-32 bg-[#F2EAE1]/55 border-y border-[#261F1C]/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="flex flex-col min-[900px]:flex-row min-[900px]:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#9E816F] mb-4">
              Guía de Aparatología Corporal
            </p>
            <BlurText
              text="Cada objetivo tiene su protocolo"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#261F1C]"
            />
          </div>

          <a
            href="#turnos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261F1C] hover:text-[#9E816F] transition-colors"
          >
            <span>Armar plan corporal personalizado</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 min-[900px]:grid-cols-3 gap-6">
          {BODY_GOALS.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: "easeOut",
              }}
            >
              <SpotlightCard
                onClick={() => handleSelectGoal(goal)}
                className="p-8 h-full flex flex-col justify-between gap-8 cursor-pointer group"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F2EAE1] text-[11px] tracking-[0.1em] uppercase text-[#63564F] mb-5">
                    {goal.need}
                  </span>

                  <h3 className="font-editorial text-3xl sm:text-[34px] text-[#261F1C] mb-3 group-hover:text-[#9E816F] transition-colors">
                    {goal.solution}
                  </h3>

                  <p className="text-[14px] leading-relaxed text-[#63564F]">
                    {goal.detail}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#261F1C]/10 text-xs font-medium text-[#261F1C]">
                  <span>Consultar protocolo</span>
                  <span className="w-8 h-8 rounded-full bg-[#F2EAE1] group-hover:bg-[#261F1C] group-hover:text-[#FBF9F6] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* Tarjeta visual de cierre */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative min-h-[290px] rounded-3xl overflow-hidden bg-[#261F1C] group"
          >
            <img
              src="https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Gabinete de estética corporal en Arumé"
              className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1411]/90 via-[#1A1411]/45 to-transparent" />
            <div className="relative z-10 h-full p-8 flex flex-col justify-end text-[#FBF9F6]">
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#D8C5B6] mb-2">
                Diagnóstico en gabinete
              </span>
              <h3 className="font-editorial text-3xl mb-2">
                Combinación de tecnologías
              </h3>
              <p className="text-sm text-[#FBF9F6]/85 leading-relaxed">
                Evaluamos tu caso en persona para combinar aparatología facial y
                corporal de forma segura.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}