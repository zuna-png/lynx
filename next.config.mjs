/** @type {import('next').NextConfig} */

// Redirecciones 301 desde las URLs del sitio de 2015 (ver PLAN.md §4).
// /distribuidores y /aviso-de-privacidad conservan su URL.
const REDIRECCIONES = [
  ["/home", "/"],
  ["/superficies-solidas", "/nosotros"],
  ["/custom-contract", "/materiales"],
  ["/gibraltar-corian-himacs-formica-krion", "/materiales#marcas"],
  ["/instalacion-de-superficies-solidas", "/proyectos"],
  ["/cubiertas-lynx", "/contacto"],
];

// Encabezados de seguridad. La CSP va en modo Report-Only primero (no bloquea nada).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const ENCABEZADOS = [
  { key: "Content-Security-Policy-Report-Only", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  // Sin includeSubDomains ni preload: el dominio tiene subdominios que no deben forzarse a HTTPS (cotizador. y el correo en Rackspace).
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: ENCABEZADOS }];
  },
  async redirects() {
    return REDIRECCIONES.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
