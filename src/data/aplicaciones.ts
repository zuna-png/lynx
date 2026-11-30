// Sectores donde trabaja LYNX. Fuente: manual de marca (audiencias) y el sitio
// de 2015 (lista de sectores y piezas institucionales).
// ⚠ Los textos son propuesta de copy; los proyectos los liga proyectos.ts.

export type AplicacionSlug = "salud" | "residencial" | "corporativo-retail" | "hospitality-educacion";

export type Aplicacion = {
  slug: AplicacionSlug;
  titulo: string;
  corto: string; // nombre breve para filtros
  titular: string;
  intro: string;
  problema: string;
  beneficios: { titulo: string; texto: string }[];
  piezas: string[];
};

export const APLICACIONES: Aplicacion[] = [
  {
    slug: "salud",
    titulo: "Salud",
    corto: "Salud",
    titular: "Superficies sin juntas donde la higiene no se negocia.",
    intro:
      "Hospitales, clínicas, laboratorios y consultorios. Superficie sólida acrílica no porosa, termoformada en una sola pieza e instalada por nuestro equipo.",
    problema:
      "Cada junta es un lugar donde se acumulan humedad, suciedad y microorganismos. En un área clínica, el acabado no es estética: es control de infecciones.",
    beneficios: [
      {
        titulo: "No porosa",
        texto: "Los líquidos y los agentes de limpieza no penetran el material. No necesita sellador.",
      },
      {
        titulo: "Sin juntas visibles",
        texto: "Las uniones se funden y se pulen en sitio. Zoclos curvos y lavabos integrados en la misma pieza.",
      },
      {
        titulo: "Resiste la limpieza diaria",
        texto: "Tolera los desinfectantes de uso hospitalario sin perder acabado.",
      },
      {
        titulo: "Reparable en sitio",
        texto: "Un rayón o un golpe se lija y se pule sin cambiar la pieza ni cerrar el área por días.",
      },
    ],
    piezas: [
      "Centrales de enfermeras",
      "Mesas y cubiertas de laboratorio",
      "Lavabos de cirujano integrados",
      "Recubrimiento de muros en quirófano",
      "Zoclo sanitario curvo",
      "Mostradores de recepción y farmacia",
    ],
  },
  {
    slug: "residencial",
    titulo: "Residencial",
    corto: "Residencial",
    titular: "Cocinas y baños que parecen esculpidos en una sola pieza.",
    intro:
      "Cubiertas monolíticas, tarjas y lavabos integrados, y formas orgánicas para residencial de lujo.",
    problema:
      "La piedra natural limita la forma: cortes rectos, juntas visibles y sellado periódico. Un diseño curvo o continuo exige otro material.",
    beneficios: [
      {
        titulo: "Formas libres",
        texto: "Curvas, cantos redondeados y transiciones que no se pueden cortar en piedra.",
      },
      {
        titulo: "Tarja integrada",
        texto: "Cubierta y tarja en una sola pieza continua: sin silicón que se ennegrezca.",
      },
      {
        titulo: "Mantenimiento simple",
        texto: "Agua y jabón. Sin selladores y sin manchas que penetren.",
      },
      {
        titulo: "Retroiluminación",
        texto: "Los colores translúcidos permiten piezas iluminadas desde dentro.",
      },
    ],
    piezas: [
      "Cubiertas e islas de cocina",
      "Tarjas integradas",
      "Lavabos y cubiertas de baño",
      "Recubrimiento de regaderas",
      "Tinas",
      "Mobiliario a medida",
    ],
  },
  {
    slug: "corporativo-retail",
    titulo: "Corporativo y retail",
    corto: "Corporativo",
    titular: "Mostradores y recepciones que aguantan el tráfico y siguen impecables.",
    intro:
      "Recepciones, mostradores, mobiliario de atención y espacios comerciales de alto tráfico.",
    problema:
      "En un espacio de alto tráfico, una superficie que se despostilla o mancha deteriora la imagen de la marca en meses.",
    beneficios: [
      {
        titulo: "Imagen continua",
        texto: "Mostradores de cualquier largo sin juntas visibles.",
      },
      {
        titulo: "Reparable",
        texto: "Los daños por uso se pulen en sitio, sin reemplazar la pieza.",
      },
      {
        titulo: "Logotipos integrados",
        texto: "Incrustaciones y grabados del color corporativo en la misma superficie.",
      },
      {
        titulo: "Formas de marca",
        texto: "Recepciones curvas y volumétricas que se vuelven parte de la identidad del espacio.",
      },
    ],
    piezas: [
      "Recepciones",
      "Mostradores de atención",
      "Cajas y puntos de venta",
      "Cubiertas de sanitarios",
      "Mobiliario de exhibición",
      "Mesas de juntas",
    ],
  },
  {
    slug: "hospitality-educacion",
    titulo: "Hospitality y educación",
    corto: "Hospitality",
    titular: "Hoteles, restaurantes y universidades que no se pueden detener por mantenimiento.",
    intro:
      "Hoteles, restaurantes, comida rápida, escuelas y universidades: superficies que resisten uso intensivo y limpieza constante.",
    problema:
      "Baños públicos, barras y comedores se usan todo el día. Cerrar un área para reparar o cambiar una cubierta cuesta dinero.",
    beneficios: [
      {
        titulo: "Uso intensivo",
        texto: "Resiste el impacto y el desgaste del uso público diario.",
      },
      {
        titulo: "Higiénica",
        texto: "Ideal para áreas de alimentos y sanitarios por su nula porosidad.",
      },
      {
        titulo: "Reparación rápida",
        texto: "Se repara en sitio, sin cerrar el área por días.",
      },
      {
        titulo: "Diseño uniforme",
        texto: "El mismo color y acabado en todas las sucursales o edificios.",
      },
    ],
    piezas: [
      "Cubiertas de lavabos públicos",
      "Barras de bar y buffet",
      "Mostradores de recepción de hotel",
      "Mesas de comedor",
      "Mesas de laboratorio escolar",
      "Recubrimiento de muros húmedos",
    ],
  },
];

export function aplicacionPorSlug(slug: string) {
  return APLICACIONES.find((a) => a.slug === slug);
}
