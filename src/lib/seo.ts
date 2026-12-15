// Datos SEO compartidos: URL del sitio, títulos y descripciones de las
// aplicaciones y miga de pan (BreadcrumbList) por ruta.
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";

export const SITIO = "https://www.lynxsurfaces.com";

// Título (sin sufijo; el template del layout añade "| LYNX") y descripción de
// cada aplicación. Texto tomado de la propia página de la aplicación.
export const SEO_APLICACION: Record<string, { titulo: string; descripcion: string }> = {
  "salud-bienestar": {
    titulo: "Superficie sólida para salud y bienestar",
    descripcion:
      "Hospitales, clínicas, laboratorios y consultorios. Superficies monolíticas y sin juntas visibles para entornos de máxima asepsia, instaladas por LYNX.",
  },
  "hoteles-restaurantes": {
    titulo: "Superficie sólida para hoteles y restaurantes",
    descripcion:
      "Hoteles, restaurantes, bares y cafeterías. Superficies que resisten uso intensivo y limpieza constante, con diseño integrado para espacios de alto tránsito.",
  },
  residencial: {
    titulo: "Superficie sólida residencial",
    descripcion:
      "Cubiertas monolíticas, tarjas y lavabos integrados, y formas orgánicas diseñadas a la medida para espacios residenciales, fabricadas e instaladas por LYNX.",
  },
  "corporativo-comercial": {
    titulo: "Superficie sólida corporativa y comercial",
    descripcion:
      "Superficies continuas para oficinas, escuelas, universidades y centros comerciales, que preservan la identidad y el prestigio de su marca.",
  },
};

const ETIQUETAS: Record<string, string> = {
  "superficie-solida": "Qué es la superficie sólida",
  materiales: "Colores y marcas",
  aplicaciones: "Aplicaciones",
  proyectos: "Proyectos",
  taller: "Taller e instalación",
  distribuidores: "Distribuidores",
  recursos: "Recursos técnicos",
  nosotros: "Nosotros",
  contacto: "Agendar asesoría",
  cotizar: "Cotizar mi proyecto",
  "cotizar/distribuidor": "Cotización para distribuidores",
};

// Nombre de cada segmento de ruta conocido; null si la ruta no existe.
function etiqueta(segmentos: string[]): string | null {
  const ruta = segmentos.join("/");
  if (ETIQUETAS[ruta]) return ETIQUETAS[ruta];
  if (segmentos.length === 2 && segmentos[0] === "aplicaciones") {
    return APLICACIONES.find((a) => a.slug === segmentos[1])?.titulo ?? null;
  }
  if (segmentos.length === 2 && segmentos[0] === "proyectos") {
    return PROYECTOS.find((p) => p.slug === segmentos[1])?.titulo ?? null;
  }
  return null;
}

// BreadcrumbList para una ruta interna; null en la portada o rutas desconocidas.
export function migaDePan(pathname: string) {
  const segmentos = pathname.split("/").filter(Boolean);
  if (segmentos.length === 0) return null;
  const items: { name: string; item: string }[] = [{ name: "Inicio", item: SITIO }];
  for (let i = 1; i <= segmentos.length; i++) {
    const nombre = etiqueta(segmentos.slice(0, i));
    if (!nombre) return null;
    items.push({ name: nombre, item: `${SITIO}/${segmentos.slice(0, i).join("/")}` });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it })),
  };
}
