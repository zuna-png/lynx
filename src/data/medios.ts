/**
 * Fotos y videos del sitio. Para poner la imagen real, llenar `src`
 * (por ejemplo "/medios/hero.jpg"). `pendiente` es solo para el equipo y nunca se muestra.
 */
export type Medio = { src?: string; poster?: string; alt: string; pendiente: string; titulo?: string };

export function medioPendiente(descripcion: string): Medio {
  return { alt: descripcion, pendiente: descripcion };
}

const paso = (t: string): Medio => ({ alt: t, pendiente: t });
const MACRO = "Macro 1:1, 1600 px o más";

export const MEDIOS = {
  hero: {
    alt: "Recepción de superficie sólida blanca con canto curvo termoformado, sin juntas visibles",
    pendiente: "Hero: pieza curva monolítica en uso, 21:9, 2400 px o más, espacio limpio a la izquierda",
  } as Medio,
  heroVideo: {
    alt: "Pieza de superficie sólida curva en uso",
    pendiente: "Hero opcional: video de 10 a 20 s sin audio, con póster",
  } as Medio,
  sectores: {
    "salud-bienestar": {
      alt: "Lavabo quirúrgico integrado en superficie sólida blanca, sin juntas",
      pendiente: "Salud: lavabo quirúrgico o central de enfermería en uso",
    },
    "hoteles-restaurantes": {
      alt: "Barra de bar en superficie sólida con frente curvo",
      pendiente: "Hoteles: barra o lavabo público en uso",
    },
    residencial: {
      alt: "Isla de cocina en superficie sólida con tarja integrada",
      pendiente: "Residencial: isla con tarja integrada",
    },
    "corporativo-comercial": {
      alt: "Recepción corporativa en superficie sólida con logotipo integrado",
      pendiente: "Corporativo: recepción con logotipo integrado",
    },
  } as Record<string, Medio>,
  procesoVideo: {
    alt: "Timelapse de termoformado y pulido en el taller LYNX",
    pendiente: "Video de 30 a 60 s sin audio, 16:9, con póster",
  } as Medio,
  pasos: [
    paso("Revisión de planos y despiece con el equipo técnico"),
    paso("Corte CNC de una pieza en el taller"),
    paso("Termoformado de una lámina sobre matriz a medida"),
    paso("Pulido de una unión hasta hacerla invisible"),
    paso("Instalación certificada en obra"),
  ] as Medio[],
  macros: [
    {
      titulo: "Unión pulida sin junta",
      alt: "Macro de una unión pulida en superficie sólida, sin junta visible",
      pendiente: MACRO,
    },
    { titulo: "Canto curvo termoformado", alt: "Macro de un canto curvo termoformado", pendiente: MACRO },
    { titulo: "Pieza retroiluminada", alt: "Superficie sólida translúcida iluminada desde el interior", pendiente: MACRO },
  ] as Medio[],
  banda: { alt: "Detalle del taller LYNX con luz baja", pendiente: "Banda oscura 21:9" } as Medio,
};
