import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

export const LUXURY_EASE = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#C4A998] via-[#9E816F] to-[#261F1C] origin-left z-[60] pointer-events-none"
    />
  );
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(196, 169, 152, 0.26)",
  onClick,
}) {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current || window.innerWidth < 900) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (window.innerWidth >= 900) setOpacity(1);
      }}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl border border-[#261F1C]/10 bg-[#FBF9F6] transition-all duration-500 hover:border-[#C4A998]/85 min-[900px]:hover:-translate-y-1 hover:shadow-[0_24px_55px_-18px_rgba(38,31,28,0.14)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="hidden min-[900px]:block pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(540px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function BlurText({
  text,
  className = "",
  delayOffset = 0,
  as: Component = "h2",
}) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 900;
  const words = text.split(" ");

  if (prefersReducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
        >
          <motion.span
            initial={
              isMobile
                ? { opacity: 0, y: "85%" }
                : { opacity: 0, filter: "blur(8px)", y: 20 }
            }
            whileInView={
              isMobile
                ? { opacity: 1, y: "0%" }
                : { opacity: 1, filter: "blur(0px)", y: 0 }
            }
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: isMobile ? 0.6 : 0.75,
              ease: LUXURY_EASE,
              delay: delayOffset + Math.min(i, 6) * 0.045,
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
  strength = 0.24,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || window.innerWidth < 900 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: offset.x, y: offset.y },
    transition: { type: "spring", stiffness: 240, damping: 18, mass: 0.4 },
    className: `inline-flex items-center justify-center gap-2 rounded-full cursor-pointer select-none ${className}`,
  };

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} {...motionProps}>
      {children}
    </motion.button>
  );
}

export function FadeUpBlock({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 900;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isMobile ? 18 : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-45px" }}
      transition={{
        duration: isMobile ? 0.6 : 0.8,
        delay: isMobile ? Math.min(delay, 0.15) : delay,
        ease: LUXURY_EASE,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxMedia({
  src,
  alt,
  className = "",
  imgClassName = "",
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 900;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={containerRef} className={`overflow-hidden relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={
          prefersReducedMotion || isMobile ? undefined : { y, scale: 1.14 }
        }
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}