// Páginas que aún no tienen diseño propio (Fase 0). Las sirve
// app/[...slug]/page.tsx. Cuando una página se construye con su propia ruta
// (p. ej. app/proyectos/page.tsx), esa ruta gana y la entrada de aquí se borra.

export type PaginaProvisional = { titulo: string; intro: string };

export const PAGINAS: Record<string, PaginaProvisional> = {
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
  "aviso-de-privacidad": {
    titulo: "Aviso de privacidad",
    intro: "Texto vigente por confirmar con el cliente.",
  },
};
