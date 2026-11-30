// Taller, proceso y cifras de la empresa.
// El proceso se basa en el manual (taller propio de termoformado + instaladores
// especializados). ⚠ Confirmar con el cliente (NEXT-STEPS, dato 9).

export const PROCESO = [
  {
    titulo: "Asesoría y diseño",
    corto: "Revisamos planos con el arquitecto y su distribuidor, y proponemos despiece y uniones.",
    detalle:
      "Antes de cortar, definimos dónde van las uniones para que queden fuera de la vista y de las zonas de agua, qué piezas se termoforman y cómo se transportan a obra.",
  },
  {
    titulo: "Corte y despiece",
    corto: "Cortamos en taller con tolerancias de fábrica.",
    detalle: "Cada pieza se corta y se cantea en taller, no en obra, para controlar medidas y acabados.",
  },
  {
    titulo: "Termoformado",
    corto: "Calentamos y curvamos el material en moldes hechos para cada pieza.",
    detalle:
      "El material se calienta hasta volverse flexible, se curva sobre un molde fabricado para esa pieza y se enfría sin perder resistencia.",
  },
  {
    titulo: "Unión y pulido",
    corto: "Fundimos las uniones y pulimos hasta que desaparecen.",
    detalle:
      "Las piezas se unen con adhesivo del mismo material y color. Después se lijan y se pulen hasta que la unión no se ve ni se siente al tacto.",
  },
  {
    titulo: "Instalación certificada",
    corto: "Nuestros instaladores entregan en obra. Sin subcontratos.",
    detalle:
      "El mismo equipo que fabricó la pieza la instala, hace las uniones finales en sitio y entrega con supervisión técnica.",
  },
];

/** ⚠ DE EJEMPLO. Pendiente del cliente. */
export const CIFRAS = {
  ejemplo: true,
  items: [
    { valor: "+20", etiqueta: "años transformando superficie sólida" },
    { valor: "1,200 m²", etiqueta: "de taller de termoformado" },
    { valor: "15", etiqueta: "instaladores certificados" },
    { valor: "48 h", etiqueta: "o menos para cotizar" },
  ],
};

export const GARANTIAS_TALLER = [
  {
    titulo: "Instaladores certificados",
    texto: "Cada instalador pasa por certificación en taller y trabaja con supervisión técnica en obra.",
  },
  {
    titulo: "Acabado monolítico",
    texto: "Si una unión se ve o se siente, la rehacemos.",
  },
  {
    titulo: "Un solo responsable",
    texto: "El taller que fabrica es el que instala. No hay a quién culpar más que a nosotros.",
  },
];
