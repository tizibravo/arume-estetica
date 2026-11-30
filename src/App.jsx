import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Lenis from "lenis";
import IntroLoader from "./components/IntroLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import SpecialtiesSection from "./components/SpecialtiesSection";
import BodyGoalsSection from "./components/BodyGoalsSection";
import ProtocolsSection from "./components/ProtocolsSection";
import TeamSection from "./components/TeamSection";
import AppointmentBuilder from "./components/AppointmentBuilder";
import FaqSection from "./components/FaqSection";
import ClosingFooter from "./components/ClosingFooter";
import { ScrollProgressBar } from "./components/ReactBitsPrimitives";
import ReviewPage from "./pages/ReviewPage";

function LandingPage() {
  const [introFinished, setIntroFinished] = useState(false);
  const [preBooking, setPreBooking] = useState({
    specialty: "",
    treatment: "",
    professional: "",
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 900;

    if (prefersReducedMotion || isTouchDevice) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#261F1C]">
      <IntroLoader onComplete={() => setIntroFinished(true)} />
      <ScrollProgressBar />
      <Navbar onSelectPreBooking={setPreBooking} />
      <main>
        <Hero
          onSelectPreBooking={setPreBooking}
          introFinished={introFinished}
        />
        <Marquee />
        <SpecialtiesSection onSelectPreBooking={setPreBooking} />
        <BodyGoalsSection onSelectPreBooking={setPreBooking} />
        <ProtocolsSection onSelectPreBooking={setPreBooking} />
        <TeamSection onSelectPreBooking={setPreBooking} />
        <AppointmentBuilder preBooking={preBooking} />
        <FaqSection />
      </main>
      <ClosingFooter />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/resena" element={<ReviewPage />} />
        <Route path="/reseña" element={<Navigate to="/resena" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}