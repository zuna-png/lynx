import type { MetadataRoute } from "next";
import { PAGINAS } from "@/lib/paginas";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.lynxsurfaces.com";
  return ["", ...Object.keys(PAGINAS)].map((ruta) => ({
    url: ruta ? `${base}/${ruta}` : base,
    lastModified: new Date(),
  }));
}
