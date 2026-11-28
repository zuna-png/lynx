// Menú principal y pie. Ver arquitectura en PLAN.md §5.

export type Enlace = { href: string; label: string };

export const MENU: Enlace[] = [
  { href: "/superficie-solida", label: "Superficie sólida" },
  { href: "/aplicaciones", label: "Aplicaciones" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/taller", label: "Taller" },
  { href: "/distribuidores", label: "Distribuidores" },
];

export const CTA_ASESORIA: Enlace = { href: "/contacto", label: "Agende asesoría" };

export const PIE: { titulo: string; enlaces: Enlace[] }[] = [
  {
    titulo: "Material",
    enlaces: [
      { href: "/superficie-solida", label: "Qué es la superficie sólida" },
      { href: "/materiales", label: "Colores y marcas" },
      { href: "/recursos", label: "Fichas técnicas" },
    ],
  },
  {
    titulo: "Aplicaciones",
    enlaces: [
      { href: "/aplicaciones/salud", label: "Salud" },
      { href: "/aplicaciones/residencial", label: "Residencial" },
      { href: "/aplicaciones/corporativo-retail", label: "Corporativo y retail" },
      { href: "/aplicaciones/hospitality-educacion", label: "Hospitality y educación" },
    ],
  },
  {
    titulo: "LYNX",
    enlaces: [
      { href: "/nosotros", label: "Nosotros" },
      { href: "/taller", label: "Taller e instalación" },
      { href: "/proyectos", label: "Proyectos" },
      { href: "/distribuidores", label: "Distribuidores" },
    ],
  },
];
