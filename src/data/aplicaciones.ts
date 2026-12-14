// Sectores donde trabaja LYNX. Textos del cliente (WEB-LYNX.docx, dic 2026), en trato de usted.

export type AplicacionSlug = "salud-bienestar" | "hoteles-restaurantes" | "residencial" | "corporativo-comercial";

export type Aplicacion = {
  slug: AplicacionSlug;
  titulo: string;
  corto: string; // nombre breve para filtros
  resumen: string; // descripción para las tarjetas del inicio
  titular: string;
  intro: string;
  problema: string;
  beneficios: { titulo: string; texto: string }[];
  piezasIntro: string; // frase bajo "Piezas que fabricamos"
  piezas: string[];
};

export const APLICACIONES: Aplicacion[] = [
  {
    slug: "salud-bienestar",
    titulo: "Salud y bienestar",
    corto: "Salud",
    resumen:
      "Lavabos quirúrgicos, centrales de enfermería, mesas de análisis de laboratorio, cubiertas en muebles de consultorio y clínicas estéticas.",
    titular: "Superficies monolíticas para entornos de máxima asepsia",
    intro: "Hospitales, clínicas, laboratorios y consultorios.",
    problema:
      "Cada unión es un punto donde se acumulan microorganismos. En entornos médicos y clínicos, el acabado no es solo estética, también es control sanitario.",
    beneficios: [
      {
        titulo: "No porosa",
        texto: "Líquidos y agentes de limpieza no penetran el material. No requiere selladores.",
      },
      {
        titulo: "Sin juntas visibles",
        texto:
          "Las piezas se funden y se pulen en sitio, integrando lavabos y zoclos curvos en una sola superficie.",
      },
      {
        titulo: "Resiste la limpieza intensiva",
        texto: "Alta tolerancia a desinfectantes de grado hospitalario sin perder su acabado.",
      },
      {
        titulo: "Reparable en sitio",
        texto: "Rayones o golpes se lijan y pulen sin cambiar la pieza ni cerrar el área por días.",
      },
    ],
    piezasIntro: "Cuidamos la calidad en los detalles de cada pieza.",
    piezas: [
      "Centrales de enfermería",
      "Lavabos quirúrgicos integrados",
      "Zoclo sanitario curvo",
      "Mesas de laboratorio",
      "Recubrimiento de muros en quirófano",
      "Mostradores de recepción y farmacia",
      "Cubiertas para muebles de consultorio",
      "Estaciones de clínicas estéticas",
      "Bancas y mobiliario para spas",
      "Cubiertas para consultorios",
    ],
  },
  {
    slug: "hoteles-restaurantes",
    titulo: "Hoteles, restaurantes y cafeterías",
    corto: "Hoteles y restaurantes",
    resumen: "Barras de bar y buffet, mesas, mostradores y recepciones, áreas de servicio y lavabos públicos.",
    titular: "Diseño integrado y resistente para espacios de alto tránsito",
    intro:
      "Hoteles, restaurantes, bares, cafeterías y mostradores de comida rápida. Superficies que resisten uso intensivo y limpieza constante.",
    problema:
      "Áreas de alto tránsito como sanitarios públicos, barras y comedores exigen continuidad. Interrumpir una zona para reparar o sustituir una cubierta compromete el servicio y la rentabilidad.",
    beneficios: [
      {
        titulo: "Alto tránsito",
        texto: "Soporta el impacto, la humedad y el desgaste de la operación diaria sin perder su apariencia.",
      },
      {
        titulo: "Higiene y fácil limpieza",
        texto:
          "Su nula porosidad evita manchas y facilita la sanitización constante en áreas de alimentos y sanitarios.",
      },
      {
        titulo: "Reparación rápida",
        texto:
          "Se repara en sitio mediante lijado y pulido, sin sustituir la pieza completa ni detener la operación por días.",
      },
      {
        titulo: "Diseño uniforme",
        texto: "Consistencia total de color y acabado en cada proyecto o sede.",
      },
    ],
    piezasIntro: "Desarrollamos cada pieza a la medida exacta de los planos de su proyecto.",
    piezas: [
      "Cubiertas para lavabos públicos y sanitarios",
      "Platos de ducha",
      "Barras de bar, buffet y cafetería",
      "Mostradores de recepción y lobby",
      "Mesas de comedor y auxiliares",
      "Recubrimiento de muros húmedos y zonas de preparación",
      "Cubiertas y lavabos para habitaciones y suites",
      "Barras y superficies retroiluminadas",
    ],
  },
  {
    slug: "residencial",
    titulo: "Residencial",
    corto: "Residencial",
    resumen: "Cubiertas e islas de cocina, tarjas integradas, lavabos y cubiertas para baños.",
    titular: "Arquitectura interior esculpida en una sola pieza",
    intro:
      "Cubiertas monolíticas, tarjas y lavabos integrados, y formas orgánicas diseñadas a la medida para espacios residenciales.",
    problema:
      "Los espacios habitacionales cobran vida cuando el diseño fluye. La superficie sólida permite dar forma a líneas limpias, transiciones suaves y piezas a medida que elevan el carácter de cada ambiente.",
    beneficios: [
      {
        titulo: "Formas libres",
        texto: "Curvas, cantos redondeados y volúmenes orgánicos que dan fluidez y calidez al diseño interior.",
      },
      {
        titulo: "Tarja integrada",
        texto:
          "Cubierta y tarja en una sola pieza continua, sin uniones visibles ni bordes donde se acumule humedad.",
      },
      {
        titulo: "Mantenimiento simple",
        texto:
          "Limpieza sencilla en el día a día, sin selladores periódicos y con alta resistencia a manchas habituales.",
      },
      {
        titulo: "Retroiluminación",
        texto:
          "Los colores translúcidos permiten crear piezas iluminadas desde el interior con un efecto cálido y arquitectónico.",
      },
    ],
    piezasIntro: "Materializamos el diseño exclusivo para cada residencia.",
    piezas: [
      "Cubiertas continuas e islas de cocina",
      "Tarjas integradas",
      "Salpicaderos continuos y remates curvos",
      "Lavabos y cubiertas de baño",
      "Recubrimiento de regaderas y nichos",
      "Tinas integradas",
      "Credenzas",
      "Mesitas auxiliares",
    ],
  },
  {
    slug: "corporativo-comercial",
    titulo: "Corporativo y comercial",
    corto: "Corporativo",
    resumen:
      "Oficinas corporativas, escuelas y universidades, recepciones, mostradores de atención, cajas y puntos de venta.",
    titular: "Identidad y solidez en espacios corporativos, institucionales y centros comerciales",
    intro: "Superficies continuas para espacios que preservan la identidad y el prestigio de la marca.",
    problema:
      "Mobiliario de atención a clientes, zonas de alimentos y bebidas en corporaciones, exhibidores en espacios comerciales, muebles fijos y móviles de centros universitarios y académicos, comedores industriales y sanitarios públicos. La superficie sólida mantiene la estética, el orden visual y la funcionalidad del proyecto.",
    beneficios: [
      {
        titulo: "Imagen continua",
        texto:
          "Mostradores y cubiertas de gran formato sin juntas visibles que preservan la limpieza y continuidad del diseño.",
      },
      {
        titulo: "Reparable en sitio",
        texto:
          "Las marcas del uso diario se renuevan mediante lijado y pulido, sin sustituir la pieza ni detener procesos operativos.",
      },
      {
        titulo: "Logotipos y diseños integrados",
        texto:
          "Tallado de precisión con router e incrustaciones de color integradas en la misma superficie para proyectar la identidad institucional.",
      },
      {
        titulo: "Formas de identidad",
        texto:
          "Geometrías curvas, rasgos gráficos y volúmenes esculpidos a medida que trasladan el lenguaje visual de la marca a la arquitectura interior.",
      },
    ],
    piezasIntro: "Adaptamos el diseño a la medida exacta de planos y especificaciones.",
    piezas: [
      "Recepciones y mostradores de atención",
      "Cajas, puntos de venta y mobiliario de exhibición",
      "Islas y kioscos comerciales",
      "Mesas de salas de reunión y áreas colaborativas",
      "Muros corporativos con logotipo integrado",
      "Cubiertas para sanitarios y lavabos colectivos",
      "Mesas de laboratorio y áreas de trabajo",
      "Mobiliario y cubiertas para escuelas y universidades",
    ],
  },
];

export function aplicacionPorSlug(slug: string) {
  return APLICACIONES.find((a) => a.slug === slug);
}
