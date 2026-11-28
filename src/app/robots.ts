import type { MetadataRoute } from "next";

// Solo producción se indexa; los previews de Vercel quedan fuera de Google.
export default function robots(): MetadataRoute.Robots {
  const produccion = process.env.VERCEL_ENV === "production";
  return produccion
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.lynxsurfaces.com/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
