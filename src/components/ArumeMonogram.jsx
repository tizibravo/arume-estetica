export default function ArumeMonogram({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.55"
      />
      {/* Trazo izquierdo curvo característico del isotipo Arumé */}
      <path
        d="M19.5 45.5C24.2 44.2 27.6 38.4 30.8 29.2L34.2 18.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* Trazo derecho estructural y remate inferior */}
      <path
        d="M33.2 18.5L43.2 45.5M26.5 36.2H39.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
    </svg>
  );
}