import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BlurText, SpotlightCard } from "./ReactBitsPrimitives";
import { SPECIALTIES } from "../data/arumeData";

function InstagramIcon({ className = "w-3.5 h-3.5" }) {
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

export default function TeamSection({ onSelectPreBooking }) {
  const prefersReducedMotion = useReducedMotion();

  const teamMembers = SPECIALTIES.flatMap((spec) =>
    spec.professionals
      .filter((name) => !name.toLowerCase().includes("equipo"))
      .map((name) => ({
        name,
        specialty: spec.title,
        instagram: spec.instagram || null,
        initials: name
          .replace(/^Dra\.\s*/i, "")
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join(""),
      }))
  );

  const handleBookWithProfessional = (member) => {
    onSelectPreBooking({
      specialty: member.specialty,
      treatment: "",
      professional: member.name,
    });
    const el = document.getElementById("turnos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="equipo"
      className="py-24 md:py-32 bg-[#F2EAE1]/55 border-y border-[#261F1C]/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="flex flex-col min-[900px]:flex-row min-[900px]:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#9E816F] mb-4">
              Equipo Arumé
            </p>
            <BlurText
              text="Profesionales detrás de cada atención"
              className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#261F1C]"
            />
          </div>

          <p className="text-sm text-[#63564F] max-w-[38ch] leading-relaxed">
            Elegí directamente la profesional con quien deseás coordinar tu
            consulta en Castelli 145.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: "easeOut",
              }}
            >
              <SpotlightCard className="p-7 h-full flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#C4A998]/30 border border-[#C4A998] flex items-center justify-center font-editorial text-xl text-[#261F1C] shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl text-[#261F1C] leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-xs tracking-[0.06em] uppercase text-[#9E816F] mt-1">
                        {member.specialty}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#261F1C]/10">
                  {member.instagram ? (
                    <a
                      href={`https://www.instagram.com/${member.instagram.replace("@", "")}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#63564F] hover:text-[#261F1C] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-[#9E816F]" />
                      <span>{member.instagram}</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#63564F]">
                      Atención en gabinete
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleBookWithProfessional(member)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#261F1C] hover:text-[#9E816F] transition-colors cursor-pointer"
                  >
                    <span>Pedir turno</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}