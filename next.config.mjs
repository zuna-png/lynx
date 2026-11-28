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

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return REDIRECCIONES.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
