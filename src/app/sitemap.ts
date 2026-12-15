import type { MetadataRoute } from "next";
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";

const BASE = "https://www.lynxsurfaces.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "",
    "superficie-solida",
    "materiales",
    "aplicaciones",
    ...APLICACIONES.map((a) => `aplicaciones/${a.slug}`),
    "proyectos",
    // Los proyectos de ejemplo no se indexan.
    ...PROYECTOS.filter((p) => !p.ejemplo).map((p) => `proyectos/${p.slug}`),
    "taller",
    "distribuidores",
    "recursos",
    "nosotros",
    "contacto",
    "cotizar",
  ];
  return rutas.map((ruta) => ({ url: ruta ? `${BASE}/${ruta}` : BASE, lastModified: new Date() }));
}
