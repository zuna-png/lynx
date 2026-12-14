import type { AplicacionSlug } from "./aplicaciones";

// Casos de estudio.
// ⚠ TODOS SON DE EJEMPLO (ejemplo: true). Stuart e ITESO existen en el sitio
// de 2015, pero sin datos; el resto es inventado para maquetar.
// Pendiente del cliente: fotos en alta y ficha de cada proyecto (PLAN.md §8, pregunta 6).

export type Proyecto = {
  slug: string;
  titulo: string;
  cliente?: string;
  ciudad: string;
  anio: number;
  aplicacion: AplicacionSlug;
  material: string; // marca + color
  m2?: number;
  resumen: string;
  reto: string;
  solucion: string;
  piezas: string[];
  fotos: string[]; // descripciones de la foto que hace falta
  destacado?: boolean;
  ejemplo: boolean;
};

export const PROYECTOS: Proyecto[] = [
  {
    slug: "iteso",
    titulo: "Universidad ITESO",
    cliente: "ITESO",
    ciudad: "Tlaquepaque, Jal.",
    anio: 2014,
    aplicacion: "corporativo-comercial",
    material: "Corian, Glacier White",
    m2: 180,
    resumen: "Cubiertas de sanitarios y laboratorios para uso estudiantil intensivo.",
    reto: "Cubiertas para cientos de usuarios al día, con limpieza constante y sin tiempo para cerrar los edificios por mantenimiento.",
    solucion: "Lavabos integrados en cubiertas continuas de varios metros, con zoclo curvo y uniones pulidas en sitio.",
    piezas: ["Cubiertas de lavabos públicos", "Mesas de laboratorio"],
    fotos: ["Vista general de sanitario", "Detalle de lavabo integrado", "Mesa de laboratorio"],
    destacado: true,
    ejemplo: true,
  },
  {
    slug: "stuart",
    titulo: "Proyecto Stuart",
    ciudad: "Guadalajara, Jal.",
    anio: 2015,
    aplicacion: "corporativo-comercial",
    material: "HI-MACS, Alpine White",
    m2: 45,
    resumen: "Recepción curva con logotipo incrustado.",
    reto: "Una recepción de 6 m de radio continuo, sin juntas visibles, que integrara el logotipo de la empresa.",
    solucion: "Frente termoformado en tres secciones unidas y pulidas en sitio; logotipo incrustado en color corporativo.",
    piezas: ["Recepción", "Mostrador de atención"],
    fotos: ["Recepción completa", "Detalle de la curva", "Logotipo incrustado"],
    destacado: true,
    ejemplo: true,
  },
  {
    slug: "clinica-zapopan",
    titulo: "Clínica de especialidades",
    ciudad: "Zapopan, Jal.",
    anio: 2025,
    aplicacion: "salud-bienestar",
    material: "Krion, Snow White",
    m2: 120,
    resumen: "Central de enfermeras y lavabos de cirujano sin una sola junta visible.",
    reto: "Cumplir los requisitos de higiene de quirófano con superficies continuas, incluidos los encuentros con muros.",
    solucion: "Central de enfermeras termoformada, lavabos de cirujano integrados y zoclo sanitario curvo en todo el piso quirúrgico.",
    piezas: ["Central de enfermeras", "Lavabos de cirujano integrados", "Zoclo sanitario curvo"],
    fotos: ["Central de enfermeras", "Lavabo de cirujano", "Encuentro curvo con muro"],
    destacado: true,
    ejemplo: true,
  },
  {
    slug: "residencia-puerta-de-hierro",
    titulo: "Residencia Puerta de Hierro",
    ciudad: "Zapopan, Jal.",
    anio: 2025,
    aplicacion: "residencial",
    material: "Corian, Deep Nocturne",
    m2: 22,
    resumen: "Isla de cocina monolítica con tarja integrada y cantos redondeados.",
    reto: "Una isla de 4.2 m que se viera como una sola pieza, con tarja integrada y sin silicón visible.",
    solucion: "Isla con cantos termoformados de radio amplio y tarja de la misma superficie, unida y pulida en sitio.",
    piezas: ["Isla de cocina", "Tarja integrada"],
    fotos: ["Isla completa", "Detalle de canto", "Tarja integrada"],
    ejemplo: true,
  },
  {
    slug: "laboratorio-clinico",
    titulo: "Laboratorio de análisis clínicos",
    ciudad: "Guadalajara, Jal.",
    anio: 2024,
    aplicacion: "salud-bienestar",
    material: "Gibraltar, Designer White",
    m2: 60,
    resumen: "Mesas de laboratorio resistentes a reactivos y fáciles de desinfectar.",
    reto: "Mesas de trabajo que resistieran reactivos y desinfección varias veces al día.",
    solucion: "Cubiertas con borde antiderrame termoformado y tarjas integradas.",
    piezas: ["Mesas y cubiertas de laboratorio"],
    fotos: ["Área de trabajo", "Borde antiderrame"],
    ejemplo: true,
  },
  {
    slug: "hotel-centro",
    titulo: "Hotel boutique en el Centro",
    ciudad: "Guadalajara, Jal.",
    anio: 2024,
    aplicacion: "hoteles-restaurantes",
    material: "HI-MACS, translúcido Lucent",
    m2: 35,
    resumen: "Barra de bar retroiluminada y lavabos de habitaciones.",
    reto: "Una barra que funcionara como pieza central del lobby, iluminada desde dentro.",
    solucion: "Frente de material translúcido termoformado con iluminación LED interior.",
    piezas: ["Barra de bar", "Cubiertas de lavabos"],
    fotos: ["Barra iluminada de noche", "Lavabo de habitación"],
    ejemplo: true,
  },
];

export function proyectoPorSlug(slug: string) {
  return PROYECTOS.find((p) => p.slug === slug);
}
