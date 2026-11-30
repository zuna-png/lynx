// Páginas que aún no tienen diseño propio (Fase 0). Las sirve
// app/[...slug]/page.tsx. Cuando una página se construye con su propia ruta
// (p. ej. app/proyectos/page.tsx), esa ruta gana y la entrada de aquí se borra.

export type PaginaProvisional = { titulo: string; intro: string };

export const PAGINAS: Record<string, PaginaProvisional> = {
  "aviso-de-privacidad": {
    titulo: "Aviso de privacidad",
    intro: "Texto vigente por confirmar con el cliente.",
  },
};
