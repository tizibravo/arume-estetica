import { MARQUEE_ITEMS } from "../data/arumeData";

export default function Marquee() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Especialidades y tecnologías de Arumé"
      className="border-b border-[#261F1C]/10 bg-[#F2EAE1]/65 py-6 overflow-hidden"
    >
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee items-center">
          {repeatedItems.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center">
              <span className="font-editorial text-2xl sm:text-3xl text-[#261F1C] px-6 sm:px-9 whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#C4A998] inline-block"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}