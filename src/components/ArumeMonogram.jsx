export default function ArumeMonogram({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Doble anillo concéntrico */}
      <circle cx="50" cy="50" r="47.5" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="50"
        cy="50"
        r="41.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.85"
      />

      {/* Asta principal derecha con remates serif */}
      <path
        d="M41.5 22.5H51.5L73.5 72.5H78.5V74H61V72.5H64.5L47.5 33.5L41.5 22.5Z"
        fill="currentColor"
      />

      {/* Trazo curvo izquierdo característico de Arumé */}
      <path
        d="M48 44.5C38.5 44.5 36.5 52 33 61.5C30.2 69 25.5 72.2 18.5 72.5V74H35.5V72.5H31.8C36.8 70.5 39.2 64.5 41.2 57.5C43 51.2 44.8 46.8 48 46V44.5Z"
        fill="currentColor"
      />
    </svg>
  );
}