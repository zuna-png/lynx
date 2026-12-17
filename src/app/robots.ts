import type { MetadataRoute } from "next";

// Solo el dominio real de producción se indexa; los previews y la URL vercel.app quedan fuera de Google.
export default function robots(): MetadataRoute.Robots {
  const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const produccion =
    process.env.VERCEL_ENV === "production" &&
    (dominio === "lynxsurfaces.com" || dominio === "www.lynxsurfaces.com");
  return produccion
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.lynxsurfaces.com/sitemap.xml" }
    : { rules: { userAgent: "*", disallow: "/" } };
}
