// Recursos técnicos: descargas, mantenimiento, garantía y preguntas frecuentes.
// Mantenimiento y FAQ: buenas prácticas generales de la categoría.
// ⚠ Descargas y garantía son DE EJEMPLO (NEXT-STEPS, dato 7).

export type Descarga = { titulo: string; tipo: string; archivo?: string; ejemplo: boolean };

export const DESCARGAS: Descarga[] = [
  { titulo: "Ficha técnica Corian", tipo: "PDF", ejemplo: true },
  { titulo: "Ficha técnica HI-MACS", tipo: "PDF", ejemplo: true },
  { titulo: "Ficha técnica Krion", tipo: "PDF", ejemplo: true },
  { titulo: "Guía de mantenimiento y limpieza", tipo: "PDF", ejemplo: true },
  { titulo: "Póliza de garantía LYNX", tipo: "PDF", ejemplo: true },
  { titulo: "Detalles constructivos para especificación", tipo: "DWG", ejemplo: true },
];

export const MANTENIMIENTO = [
  {
    titulo: "Limpieza diaria",
    texto: "Agua tibia con jabón neutro o un limpiador doméstico no abrasivo, y un paño suave. Seque para evitar marcas de agua.",
  },
  {
    titulo: "Manchas difíciles",
    texto: "Un limpiador en crema ligeramente abrasivo con una fibra suave, en movimientos circulares. Enjuague y seque.",
  },
  {
    titulo: "Desinfección",
    texto: "Tolera los desinfectantes de uso común en hospitales. Enjuague después de usar productos con cloro concentrado.",
  },
  {
    titulo: "Calor",
    texto: "Use siempre protectores o trivets bajo ollas, sartenes y aparatos calientes. El calor directo puede marcar la superficie.",
  },
  {
    titulo: "Evite",
    texto: "Removedores de pintura, acetona y limpiadores para hornos o drenajes. Si caen por accidente, enjuague de inmediato.",
  },
  {
    titulo: "Rayones",
    texto: "Los rayones finos se quitan con una fibra suave. Los profundos o las quemaduras los repara su distribuidor en sitio.",
  },
];

/** ⚠ DE EJEMPLO: términos por confirmar con el cliente. */
export const GARANTIA = {
  ejemplo: true,
  resumen:
    "Garantía de fabricación del material, más garantía de LYNX sobre termoformado e instalación. La gestiona su distribuidor autorizado.",
  puntos: [
    "Material: según la garantía de cada fabricante.",
    "Termoformado, uniones e instalación: 10 años.",
    "Cobertura: defectos de fabricación e instalación en uso normal.",
    "No cubre: daños por calor directo, golpes o productos químicos no recomendados.",
  ],
};

export const FAQ = [
  {
    p: "¿Qué es la superficie sólida?",
    r: "Un material de resina acrílica con cargas minerales, homogéneo en todo su espesor. Se corta como madera, se curva con calor y se une sin juntas visibles.",
  },
  {
    p: "¿Es lo mismo que el cuarzo o el granito?",
    r: "No. La piedra y el cuarzo no se pueden curvar ni unir sin juntas visibles. La superficie sólida sí, y además es no porosa y reparable en sitio. Su punto débil es el calor directo: se usan protectores.",
  },
  {
    p: "¿De verdad no se ven las uniones?",
    r: "Bien instalada, no. Las piezas se unen con adhesivo del mismo material y se pulen hasta que la unión no se ve ni se siente. Por eso la instalación la hace nuestro equipo y no un tercero.",
  },
  {
    p: "¿Sirve para hospitales y laboratorios?",
    r: "Sí. Es uno de sus usos principales: al no tener poros ni juntas, no hay dónde se acumulen bacterias, hongos o humedad, y tolera los desinfectantes de uso hospitalario.",
  },
  {
    p: "¿Se puede reparar si se raya o se golpea?",
    r: "Sí. Como el color atraviesa todo el espesor, los rayones y quemaduras leves se lijan y se pulen en sitio, sin cambiar la pieza.",
  },
  {
    p: "¿Cómo cotizo un proyecto?",
    r: "Use el botón Cotizar mi proyecto o escríbanos por WhatsApp. Su distribuidor autorizado lo contacta, revisa los planos con nuestro equipo técnico y le entrega la cotización en 48 horas.",
  },
  {
    p: "¿Qué diferencia hay entre termoformado y postformado?",
    r: "En el termoformado, el material se calienta con control térmico y se moldea sobre matrices a medida, sin perder resistencia. En el postformado, armamos y damos forma a la pieza mediante uniones con adhesivos especializados. Elegimos la vía según el diseño de cada pieza.",
  },
  {
    p: "¿Puedo comprar directamente a LYNX?",
    r: "Atendemos cada proyecto a través de un distribuidor autorizado, que es quien cotiza, factura y da seguimiento. Si no tiene uno, le asignamos el más cercano a su proyecto.",
  },
  {
    p: "¿Hacen proyectos fuera de Jalisco?",
    r: "Sí, a través de nuestra red de distribuidores. Consulte el distribuidor de su estado en la página de distribuidores.",
  },
];
