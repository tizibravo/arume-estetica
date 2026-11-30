import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Star, ArrowUpRight, ArrowLeft, MessageCircle, Check } from "lucide-react";
import ArumeMonogram from "../components/ArumeMonogram";
import {
  MagneticButton,
  SpotlightCard,
  LUXURY_EASE,
} from "../components/ReactBitsPrimitives";
import { CLINIC_INFO, buildWhatsAppLink } from "../data/arumeData";

export default function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [privateFeedback, setPrivateFeedback] = useState("");
  const [copiedPrompt, setCopiedPrompt] = useState("");

  const activeStars = hoveredRating || rating;

  const quickHighlights = [
    "Excelente atención profesional",
    "Calidez en el gabinete",
    "Muy buenos resultados",
  ];

  const handleCopyHighlight = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedPrompt(text);
    setTimeout(() => setCopiedPrompt(""), 2000);
  };

  const privateWhatsAppHref = buildWhatsAppLink(
    `Hola Arumé, quería compartirles un comentario sobre mi experiencia en el centro: ${
      privateFeedback.trim() || "(escribir comentario)"
    }`
  );

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#261F1C] flex flex-col justify-between relative overflow-hidden px-5 py-6 sm:py-8">
      {/* Auras ambientales cálidas posicionadas en absoluto */}
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#C4A998]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -bottom-24 -right-24 w-[380px] h-[380px] rounded-full bg-[#C4A998]/20 blur-[110px]"
      />

      {/* Cabecera minimalista */}
      <header className="relative z-10 max-w-xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs tracking-[0.06em] uppercase text-[#63564F] hover:text-[#261F1C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al sitio</span>
        </Link>

        <span className="text-[11px] tracking-[0.16em] uppercase text-[#9E816F]">
          {CLINIC_INFO.address}
        </span>
      </header>

      {/* Tarjeta central enfocada a conversión */}
      <main className="relative z-10 max-w-xl w-full mx-auto my-auto py-6">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          <SpotlightCard className="p-7 sm:p-10 text-center shadow-[0_24px_65px_-20px_rgba(38,31,28,0.14)]">
            <div className="flex flex-col items-center mb-5">
              <div className="w-15 h-15 rounded-full bg-[#F2EAE1] flex items-center justify-center mb-3.5">
                <ArumeMonogram className="w-10 h-10 text-[#261F1C]" />
              </div>
              <span className="font-editorial text-2xl tracking-[0.18em] uppercase text-[#261F1C]">
                {CLINIC_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#9E816F] mt-0.5">
                {CLINIC_INFO.subtitle}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl leading-[1.1] text-[#261F1C] mb-3">
              ¿Cómo fue tu experiencia hoy?
            </h1>

            <p className="text-sm text-[#63564F] max-w-[38ch] mx-auto leading-relaxed mb-7">
              Tu opinión nos ayuda a seguir brindando la mejor atención médica y
              estética en Pergamino.
            </p>

            {/* Selector interactivo de 5 estrellas */}
            <div
              role="radiogroup"
              aria-label="Calificación de experiencia"
              className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-7"
            >
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isFilled = starValue <= activeStars;
                return (
                  <button
                    key={starValue}
                    type="button"
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(starValue)}
                    aria-label={`${starValue} ${
                      starValue === 1 ? "estrella" : "estrellas"
                    }`}
                    className="p-1.5 transition-transform duration-200 hover:scale-115 active:scale-95 cursor-pointer"
                  >
                    <Star
                      className={`w-9 h-9 sm:w-10 sm:h-10 transition-colors duration-200 ${
                        isFilled
                          ? "fill-[#B49782] text-[#B49782]"
                          : "fill-transparent text-[#261F1C]/25"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Flujo dinámico según la puntuación elegida */}
            <AnimatePresence mode="wait">
              {rating >= 4 && (
                <motion.div
                  key="positive-review"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="pt-6 border-t border-[#261F1C]/10 space-y-6"
                >
                  <p className="font-editorial italic text-xl text-[#261F1C]">
                    ¡Muchas gracias por elegirnos!
                  </p>

                  <div>
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#63564F] mb-2.5">
                      Tocá una frase si querés copiarla para tu reseña
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {quickHighlights.map((phrase) => {
                        const isCopied = copiedPrompt === phrase;
                        return (
                          <button
                            key={phrase}
                            type="button"
                            onClick={() => handleCopyHighlight(phrase)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2EAE1] hover:bg-[#C4A998]/35 text-xs text-[#261F1C] transition-colors cursor-pointer"
                          >
                            {isCopied && (
                              <Check className="w-3 h-3 text-[#9E816F]" />
                            )}
                            <span>{isCopied ? "Copiado" : phrase}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <MagneticButton
                      href={CLINIC_INFO.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-8 py-4 bg-[#261F1C] text-[#FBF9F6] text-sm font-medium hover:bg-[#3A302B] shadow-lg"
                    >
                      <span>Publicar reseña en Google Maps</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C4A998]" />
                    </MagneticButton>
                  </div>
                </motion.div>
              )}

              {rating > 0 && rating <= 3 && (
                <motion.div
                  key="private-feedback"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="pt-6 border-t border-[#261F1C]/10 text-left space-y-4"
                >
                  <p className="text-sm text-[#261F1C] font-medium">
                    Contanos qué podemos mejorar
                  </p>
                  <p className="text-xs text-[#63564F] leading-relaxed">
                    Tu mensaje llega de forma directa y privada a nuestro
                    equipo para que podamos ayudarte.
                  </p>

                  <textarea
                    rows={3}
                    value={privateFeedback}
                    onChange={(e) => setPrivateFeedback(e.target.value)}
                    placeholder="Escribí acá tu comentario..."
                    className="w-full rounded-2xl bg-[#F2EAE1]/80 border border-[#261F1C]/12 p-3.5 text-sm text-[#261F1C] placeholder:text-[#63564F]/50 focus:outline-none focus:border-[#9E816F]"
                  />

                  <a
                    href={privateWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-full bg-[#261F1C] text-[#FBF9F6] text-xs font-medium tracking-[0.04em] inline-flex items-center justify-center gap-2 hover:bg-[#3A302B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C4A998]" />
                    <span>Enviar comentario privado por WhatsApp</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            {rating === 0 && (
              <div className="pt-4 border-t border-[#261F1C]/10">
                <a
                  href={CLINIC_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#63564F] hover:text-[#261F1C] underline underline-offset-4 decoration-[#C4A998]"
                >
                  <span>Ir directo a Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </SpotlightCard>
        </motion.div>
      </main>

      {/* Pie discreto */}
      <footer className="relative z-10 max-w-xl w-full mx-auto text-center text-[11px] text-[#63564F]">
        {CLINIC_INFO.name} · {CLINIC_INFO.subtitle} · {CLINIC_INFO.city}
      </footer>
    </div>
  );
}