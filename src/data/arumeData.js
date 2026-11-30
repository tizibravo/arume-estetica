export const CLINIC_INFO = {
  name: "Arumé",
  subtitle: "Estética y Medicina",
  tagline: "Médicas y profesionales",
  bio: "Medicina estética, cosmiatría, flebología, masajes, aparatología corporal y facial.",
  address: "Castelli 145",
  city: "Pergamino, Buenos Aires",
  instagramHandle: "@arume.estetica",
  instagramUrl: "https://www.instagram.com/arume.estetica/",
  // Reemplazar con el número real de Arumé (formato internacional sin + ni espacios)
  whatsappNumber: "5492477000000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Castelli+145+Pergamino+Buenos+Aires",
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJ2aYshGS1uZURbe1cabgw_iY",
};

export function buildWhatsAppLink(message) {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Datos para el módulo interactivo flotante del Hero
export const HERO_TABS = [
  {
    id: "facial",
    label: "Facial",
    focus: "Dermato-cosmiatría y Medicina Estética",
    count: "14 protocolos",
    items: [
      "Limpiezas faciales",
      "Peelings químicos",
      "Microneedling (Dermapen)",
      "Masajes faciales Kobido",
      "Armonización facial y Bótox",
    ],
  },
  {
    id: "corporal",
    label: "Corporal",
    focus: "Aparatología y Masajes",
    count: "9 tecnologías",
    items: [
      "Liposonix",
      "Criolipólisis y HIFU 7D",
      "Alpha Synergy y Dermohealth",
      "Depilación láser",
      "Masajes descontracturantes",
    ],
  },
  {
    id: "medico",
    label: "Médico",
    focus: "Flebo-linfología y Procedimientos",
    count: "Atención médica",
    items: [
      "Escleroterapia y FOAM",
      "Cirugía láser",
      "Cirugías menores ambulatorias",
      "Control de lesiones de piel",
      "Hilos tensores y Bioestimuladores",
    ],
  },
];

// Cinta continua de especialidades y aparatología real
export const MARQUEE_ITEMS = [
  "Medicina Estética",
  "Flebo-linfología",
  "Dermato-cosmiatría",
  "HIFU 7D",
  "Liposonix",
  "Alpha Synergy",
  "Criolipólisis",
  "Dermohealth",
  "Microneedling Dermapen",
  "Masajes Kobido",
  "Fototerapia LED",
  "Depilación Láser",
];

// Las 6 áreas reales con sus profesionales y tratamientos exactos
export const SPECIALTIES = [
  {
    id: "medicina-estetica",
    title: "Medicina estética",
    professionals: ["Dra. Yésica Lucero"],
    instagram: "@dra.yesicalucero",
    treatments: [
      "Hilos tensores",
      "Rinomodelación",
      "Armonización facial",
      "Rellenos",
      "Luz pulsada",
      "Fraxface",
      "Profhilo",
      "Radiesse",
      "Bótox",
    ],
  },
  {
    id: "flebo-linfologia",
    title: "Flebo-linfología",
    professionals: ["Dra. Yanina Aranda"],
    instagram: "@drayaninaaranda",
    treatments: [
      "Escleroterapia",
      "FOAM",
      "Cirugía láser",
      "Curaciones",
      "Cirugías menores ambulatorias",
    ],
  },
  {
    id: "dermato-cosmiatria",
    title: "Dermato-cosmiatría",
    professionals: ["Florencia Ganem", "Brunella Bareiro"],
    treatments: [
      "Limpiezas faciales",
      "Peelings químicos",
      "Tratamientos antiage",
      "Microneedling",
      "Radiofrecuencia",
      "Ozono",
      "Masajes faciales Kobido",
      "Fototerapia en cabina LED",
      "Alta frecuencia",
    ],
  },
  {
    id: "aparatologia",
    title: "Aparatología facial y corporal",
    professionals: ["Equipo profesional Arumé"],
    treatments: [
      "HIFU 7D",
      "Liposonix",
      "Body Go",
      "Criolipólisis",
      "Depilación láser",
      "Alpha Synergy",
      "Dermohealth",
      "HIMFU",
      "Dermapen",
    ],
  },
  {
    id: "masajes",
    title: "Masajes relajantes y descontracturantes",
    professionals: ["Alejandra Stevano"],
    treatments: [
      "Masajes relajantes",
      "Masajes descontracturantes",
      "Masaje movilizador",
    ],
  },
  {
    id: "belleza",
    title: "Belleza de manos, pies, cejas y pestañas",
    professionals: ["Rocío Martínez"],
    treatments: [
      "Belleza de manos",
      "Belleza de pies",
      "Diseño de cejas",
      "Pestañas",
    ],
  },
];

// Objetivos corporales reales extraídos de sus placas
export const BODY_GOALS = [
  {
    id: "adiposidad",
    need: "Eliminar adiposidad localizada",
    solution: "Liposonix",
    detail:
      "Tecnología no invasiva, rápida y efectiva para eliminar adiposidad localizada y tensar la piel.",
  },
  {
    id: "celulitis",
    need: "Celulitis y calidad de la piel",
    solution: "Alpha Synergy",
    detail:
      "Combinación de tratamientos orientada a mejorar la textura y firmeza cutánea.",
  },
  {
    id: "retencion",
    need: "Retención o pesadez",
    solution: "Dermohealth / Masaje movilizador",
    detail:
      "Drenaje y movilización tisular para aliviar la sensación de pesadez corporal.",
  },
  {
    id: "tonificacion",
    need: "Tonificación muscular",
    solution: "Electrodos",
    detail:
      "Estimulación localizada para acompañar el trabajo de firmeza y tono muscular.",
  },
  {
    id: "personalizado",
    need: "Si necesitás tratar varias cosas a la vez",
    solution: "Plan corporal personalizado",
    detail:
      "Evaluación integral en gabinete para combinar tecnologías según tus objetivos.",
  },
];

// Protocolos destacados con texto fiel a sus publicaciones
export const FEATURED_PROTOCOLS = [
  {
    id: "fototerapia-led",
    category: "Cierre de protocolos faciales",
    title: "Fototerapia en cabina LED",
    duration: "20 minutos · 100% indoloro",
    summary:
      "Acelera la reparación de los tejidos, estimula la producción natural de colágeno, frena la inflamación y devuelve vitalidad y luminosidad sin tiempo de recuperación. Se complementa con alta frecuencia y ozonoterapia.",
    image:
      "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Tratamiento facial con fototerapia LED en gabinete",
  },
  {
    id: "liposonix",
    category: "Aparatología corporal",
    title: "Liposonix: reducción y tensado",
    duration: "No invasivo · Rápido y efectivo",
    summary:
      "Nuestro tratamiento elegido para eliminar adiposidad localizada y tensar la piel de manera no invasiva, logrando cambios visibles sin pasar por quirófano.",
    image:
      "https://images.pexels.com/photos/3764568/pexels-photo-3764568.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Tratamiento corporal de aparatología estética",
  },
  {
    id: "microneedling",
    category: "Dermato-cosmiatría",
    title: "Microneedling (Dermapen)",
    duration: "Estimulación de colágeno y elastina",
    summary:
      "Crea microcanales mediante microlesiones controladas que activan la reparación cutánea. Indicado para secuelas de acné, líneas finas, poros dilatados, piel opaca y manchas solares.",
    image:
      "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Procedimiento facial de dermato-cosmiatría",
  },
];

// Preguntas frecuentes respondidas únicamente con datos confirmados del material
export const FAQS = [
  {
    question: "¿Qué profesionales atienden en Arumé?",
    answer:
      "Contamos con un equipo de médicas y profesionales especializadas en cada área: Dra. Yésica Lucero (Medicina estética), Dra. Yanina Aranda (Flebo-linfología y cirugías menores ambulatorias), Florencia Ganem y Brunella Bareiro (Dermato-cosmiatría), Alejandra Stevano (Masajes relajantes y descontracturantes) y Rocío Martínez (Belleza de manos, pies, cejas y pestañas).",
  },
  {
    question: "¿En qué consiste la sesión de fototerapia en cabina LED?",
    answer:
      "Es una sesión de 20 minutos, 100% indolora, relajante y sin tiempo de recuperación. La luz trabaja a nivel celular para acelerar la reparación de los tejidos, estimular el colágeno natural, frenar la inflamación y devolver luminosidad a la piel.",
  },
  {
    question: "¿Para qué está indicado el Microneedling (Dermapen)?",
    answer:
      "Está destinado a mejorar la textura y firmeza de la piel, aportar luminosidad y tratar secuelas de acné, líneas finas, signos de edad, poros dilatados, piel opaca y manchas solares mediante la estimulación natural de colágeno y elastina.",
  },
  {
    question: "¿Se realizan procedimientos quirúrgicos ambulatorios?",
    answer:
      "Sí. Además del cuidado de la salud vascular (escleroterapia, FOAM y cirugía láser), la Dra. Yanina Aranda realiza cirugías menores ambulatorias rápidas y control temprano de lesiones en la piel.",
  },
  {
    question: "¿Dónde está ubicado el centro y cómo se solicitan turnos?",
    answer:
      "Nos encontramos en Castelli 145, Pergamino (Buenos Aires). Podés solicitar tu turno directamente por WhatsApp eligiendo el tratamiento o la profesional con quien deseás atenderte.",
  },
];