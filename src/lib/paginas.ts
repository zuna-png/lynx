// Páginas que aún no tienen diseño propio (Fase 0). Las sirve
// app/[...slug]/page.tsx. Cuando una página se construye con su propia ruta
// (p. ej. app/proyectos/page.tsx), esa ruta gana y la entrada de aquí se borra.

export type PaginaProvisional = { titulo: string; intro: string };

export const PAGINAS: Record<string, PaginaProvisional> = {
  "superficie-solida": {
    titulo: "Qué es la superficie sólida",
    intro:
      "Resina 100% acrílica con cargas minerales: no porosa, termoformable, reparable en sitio y más resistente que la piedra natural.",
  },
  materiales: {
    titulo: "Colores y marcas",
    intro:
      "Línea Contract con colores siempre en existencia y línea Custom con más de 100 colores termoformables. Trabajamos Corian, HI-MACS, Krion, Gibraltar y Formica.",
  },
  aplicaciones: {
    titulo: "Aplicaciones",
    intro:
      "Salud, residencial, corporativo y retail, hospitality y educación: dónde una superficie continua y aséptica hace la diferencia.",
  },
  "aplicaciones/salud": {
    titulo: "Superficie sólida para salud",
    intro:
      "Centrales de enfermeras, quirófanos, laboratorios y lavabos integrados sin juntas que acumulen gérmenes.",
  },
  "aplicaciones/residencial": {
    titulo: "Cocinas y baños premium",
    intro: "Cubiertas monolíticas, tarjas integradas y formas orgánicas para residencial de lujo.",
  },
  "aplicaciones/corporativo-retail": {
    titulo: "Corporativo y retail",
    intro: "Recepciones, mostradores y mobiliario para espacios de alto tráfico.",
  },
  "aplicaciones/hospitality-educacion": {
    titulo: "Hospitality y educación",
    intro: "Hoteles, restaurantes, escuelas y universidades.",
  },
  proyectos: {
    titulo: "Proyectos",
    intro: "Casos de estudio por aplicación y material.",
  },
  taller: {
    titulo: "Taller e instalación",
    intro:
      "Del corte al termoformado, la unión y el pulido: instaladores propios para un acabado monolítico garantizado.",
  },
  recursos: {
    titulo: "Recursos técnicos",
    intro: "Fichas técnicas, guía de mantenimiento, garantía y preguntas frecuentes.",
  },
  distribuidores: {
    titulo: "Distribuidores",
    intro:
      "Encuentre a su distribuidor autorizado o conviértase en uno. LYNX nunca cotiza por fuera del canal.",
  },
  nosotros: {
    titulo: "Nosotros",
    intro: "Un taller especializado en transformar superficies sólidas.",
  },
  contacto: {
    titulo: "Agende asesoría",
    intro:
      "Cuéntenos de su proyecto y lo canalizamos con su distribuidor autorizado. Cotización en 48 horas o menos.",
  },
  "aviso-de-privacidad": {
    titulo: "Aviso de privacidad",
    intro: "Texto vigente por confirmar con el cliente.",
  },
};
