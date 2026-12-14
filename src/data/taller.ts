// Proceso, cifras y garantías del taller. Textos del cliente (WEB-LYNX.docx, dic 2026). Cifras de ejemplo hasta confirmar.

export const PROCESO = [
  {
    titulo: "Asesoría y diseño técnico",
    corto: "Analizamos los planos y definimos uniones, piezas y traslado a obra.",
    detalle:
      "Antes de cortar, analizamos los planos de su proyecto para definir la ubicación estratégica de las uniones, fuera de la vista y lejos de zonas de agua; determinar qué piezas se postforman o termoforman, y planear su logística de traslado a obra.",
  },
  {
    titulo: "Corte y despiece de precisión",
    corto: "Cortamos, mecanizamos y canteamos cada pieza en nuestro taller.",
    detalle:
      "Cada pieza se corta, se mecaniza y se cantea en nuestro taller a partir de los planos del proyecto, para asegurar exactitud dimensional y control de acabados antes de su traslado.",
  },
  {
    titulo: "Termoformado y postformado a medida",
    corto: "Damos forma a cada pieza con calor o con uniones especializadas.",
    detalle:
      "Combinamos dos vías de conformado según el diseño de la pieza: el termoformado, donde el material se calienta con control térmico y se moldea sobre matrices a medida sin perder resistencia, y el postformado, donde armamos y damos forma a piezas mediante uniones con adhesivos especializados.",
  },
  {
    titulo: "Unión y pulido monolítico",
    corto: "Unimos y pulimos hasta lograr continuidad total.",
    detalle:
      "Ensamblamos las piezas con adhesivos formulados en la misma composición y tono de la superficie, para después lijar y pulir hasta lograr una continuidad total a la vista y al tacto.",
  },
  {
    titulo: "Instalación certificada en obra",
    corto: "El mismo equipo instala y entrega en obra.",
    detalle:
      "El mismo equipo que manufacturó cada elemento ejecuta la instalación, resuelve las uniones finales en sitio y realiza la entrega bajo estricta supervisión técnica.",
  },
];

/** Confirmadas por el cliente en WEB-LYNX.docx (dic 2026). */
export const CIFRAS = {
  ejemplo: false,
  items: [
    { valor: "+20", etiqueta: "años transformando superficie sólida" },
    { valor: "1,200 m²", etiqueta: "de taller de postformado" },
    { valor: "15", etiqueta: "instaladores certificados" },
    { valor: "48 horas", etiqueta: "tiempo máximo para entrega de cotización" },
  ],
};

export const GARANTIAS_TALLER = [
  {
    titulo: "Instaladores certificados",
    texto: "Personal capacitado y certificado en taller, operando siempre bajo supervisión técnica en obra.",
  },
  {
    titulo: "Acabado monolítico",
    texto:
      "Uniones imperceptibles a la vista y al tacto. Si algún detalle no cumple nuestro estándar en la entrega, se corrige o rehace.",
  },
  {
    titulo: "Un solo responsable",
    texto:
      "Fabricación e instalación bajo el mismo equipo de taller, garantizando control total y respuesta directa en todo su proyecto.",
  },
];
