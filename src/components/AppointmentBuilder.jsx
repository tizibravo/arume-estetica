import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  BlurText,
  MagneticButton,
  SpotlightCard,
} from "./ReactBitsPrimitives";
import {
  CLINIC_INFO,
  SPECIALTIES,
  buildWhatsAppLink,
} from "../data/arumeData";

export default function AppointmentBuilder({ preBooking }) {
  const [selectedSpecialty, setSelectedSpecialty] = useState(
    SPECIALTIES[0].title
  );
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [selectedProfessional, setSelectedProfessional] = useState("");
  const [patientName, setPatientName] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preBooking?.specialty) {
      const matched = SPECIALTIES.find(
        (s) =>
          s.title.toLowerCase() === preBooking.specialty.toLowerCase() ||
          preBooking.specialty.toLowerCase().includes(s.title.toLowerCase())
      );
      if (matched) {
        setSelectedSpecialty(matched.title);
      }
    }
    if (preBooking?.treatment !== undefined) {
      setSelectedTreatment(preBooking.treatment);
    }
    if (preBooking?.professional !== undefined) {
      setSelectedProfessional(preBooking.professional);
    }
  }, [preBooking]);

  const currentSpecObj =
    SPECIALTIES.find((s) => s.title === selectedSpecialty) || SPECIALTIES[0];

  const handleSpecialtyChange = (newTitle) => {
    setSelectedSpecialty(newTitle);
    const spec = SPECIALTIES.find((s) => s.title === newTitle);
    setSelectedTreatment("");
    setSelectedProfessional(
      spec && spec.professionals.length === 1 ? spec.professionals[0] : ""
    );
  };

  const composedMessage = (() => {
    const parts = ["Hola Arumé, quisiera consultar por un turno"];
    if (selectedTreatment) {
      parts.push(`para ${selectedTreatment}`);
    } else if (selectedSpecialty) {
      parts.push(`en el área de ${selectedSpecialty}`);
    }
    if (selectedProfessional) {
      parts.push(`con ${selectedProfessional}`);
    }
    if (patientName.trim()) {
      parts.push(`(Nombre: ${patientName.trim()})`);
    }
    return `${parts.join(" ")}.`;
  })();

  const whatsappHref = buildWhatsAppLink(composedMessage);

  return (
    <section
      id="turnos"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute top-1/3 left-10 w-[380px] h-[380px] rounded-full bg-[#C4A998]/22 blur-[120px]"
      />

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 min-[900px]:grid-cols-12 gap-12 min-[900px]:gap-14 items-start">
        {/* Columna izquierda */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="min-[900px]:col-span-5"
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#9E816F] mb-4">
            Reserva de Turnos
          </p>

          <BlurText
            text="Coordiná tu consulta en un paso"
            className="font-editorial text-4xl sm:text-5xl leading-[1.06] text-[#261F1C] mb-6"
          />

          <p className="text-[15px] leading-relaxed text-[#63564F] max-w-[44ch] mb-8">
            Seleccioná la especialidad, el protocolo o la profesional con quien
            deseás atenderte. Armamos el mensaje listo para enviarlo directo al
            WhatsApp de Arumé.
          </p>

          <div className="p-6 rounded-2xl bg-[#F2EAE1]/80 border border-[#261F1C]/10 space-y-2">
            <p className="text-xs tracking-[0.14em] uppercase text-[#9E816F] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Consultorios Arumé</span>
            </p>
            <p className="font-editorial text-2xl text-[#261F1C]">
              {CLINIC_INFO.address}, {CLINIC_INFO.city}
            </p>
          </div>
        </motion.div>

        {/* Columna derecha: Configurador en SpotlightCard */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="min-[900px]:col-span-7"
        >
          <SpotlightCard className="p-7 sm:p-10 shadow-[0_24px_60px_-20px_rgba(38,31,28,0.12)]">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="specialty-select"
                  className="block text-[11px] tracking-[0.16em] uppercase text-[#63564F] mb-2.5"
                >
                  01 · Especialidad
                </label>
                <select
                  id="specialty-select"
                  value={selectedSpecialty}
                  onChange={(e) => handleSpecialtyChange(e.target.value)}
                  className="w-full rounded-2xl bg-[#F2EAE1]/75 border border-[#261F1C]/12 px-4 py-3.5 text-sm sm:text-base text-[#261F1C] focus:outline-none focus:border-[#9E816F] cursor-pointer"
                >
                  {SPECIALTIES.map((spec) => (
                    <option key={spec.id} value={spec.title}>
                      {spec.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="treatment-select"
                  className="block text-[11px] tracking-[0.16em] uppercase text-[#63564F] mb-2.5"
                >
                  02 · Tratamiento o consulta
                </label>
                <select
                  id="treatment-select"
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  className="w-full rounded-2xl bg-[#F2EAE1]/75 border border-[#261F1C]/12 px-4 py-3.5 text-sm sm:text-base text-[#261F1C] focus:outline-none focus:border-[#9E816F] cursor-pointer"
                >
                  <option value="">Consulta general / Evaluación</option>
                  {currentSpecObj.treatments.map((treatment) => (
                    <option key={treatment} value={treatment}>
                      {treatment}
                    </option>
                  ))}
                  {selectedTreatment &&
                    !currentSpecObj.treatments.includes(selectedTreatment) && (
                      <option value={selectedTreatment}>
                        {selectedTreatment}
                      </option>
                    )}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="professional-select"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#63564F] mb-2.5"
                  >
                    03 · Profesional
                  </label>
                  <select
                    id="professional-select"
                    value={selectedProfessional}
                    onChange={(e) => setSelectedProfessional(e.target.value)}
                    className="w-full rounded-2xl bg-[#F2EAE1]/75 border border-[#261F1C]/12 px-4 py-3.5 text-sm sm:text-base text-[#261F1C] focus:outline-none focus:border-[#9E816F] cursor-pointer"
                  >
                    <option value="">Indistinto / Según disponibilidad</option>
                    {currentSpecObj.professionals.map((prof) => (
                      <option key={prof} value={prof}>
                        {prof}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#63564F] mb-2.5"
                  >
                    04 · Tu nombre (opcional)
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ej. María"
                    className="w-full rounded-2xl bg-[#F2EAE1]/75 border border-[#261F1C]/12 px-4 py-3.5 text-sm sm:text-base text-[#261F1C] placeholder:text-[#63564F]/50 focus:outline-none focus:border-[#9E816F]"
                  />
                </div>
              </div>

              {/* Vista previa del mensaje */}
              <div className="p-5 rounded-2xl bg-[#F2EAE1]/55 border border-[#C4A998]/40">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[#9E816F] mb-1.5">
                  Vista previa del mensaje
                </span>
                <p className="font-editorial italic text-xl text-[#261F1C]">
                  «{composedMessage}»
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-5">
                <MagneticButton
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-[#261F1C] text-[#FBF9F6] text-sm font-medium hover:bg-[#3A302B] shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#C4A998]" />
                  <span>Enviar consulta por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#63564F] hover:text-[#261F1C] underline underline-offset-4"
                >
                  Instagram ({CLINIC_INFO.instagramHandle})
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}