// Líneas y marcas. Fuente: sitio de 2015 (/custom-contract y /gibraltar-...).
// ⚠ Los 7 colores Contract son DE EJEMPLO (PLAN.md §8, pregunta 7).
// ⚠ Las marcas vigentes están por confirmar (pregunta 8).

export type Color = { nombre: string; hex: string; translucido?: boolean };

export const CONTRACT = {
  titulo: "Línea Contract",
  resumen: "7 colores siempre en existencia, con tiempo de entrega garantizado. Para proyectos institucionales y de volumen.",
  colores: [
    { nombre: "Blanco Glaciar", hex: "#F4F5F3" },
    { nombre: "Blanco Hueso", hex: "#ECE8DF" },
    { nombre: "Gris Perla", hex: "#D5D7D6" },
    { nombre: "Arena", hex: "#D9CDB8" },
    { nombre: "Gris Concreto", hex: "#A3A6A4" },
    { nombre: "Grafito", hex: "#4B4F52" },
    { nombre: "Negro Profundo", hex: "#23252A" },
  ] satisfies Color[],
  ejemplo: true,
};

export const CUSTOM = {
  titulo: "Línea Custom",
  resumen: "Más de 100 colores termoformables, incluidos translúcidos para retroiluminar. Para diseño a medida.",
  // Muestra visual de la variedad (no es el catálogo real).
  muestra: [
    "#F6F4EF", "#E9E4D8", "#D8CFC0", "#C3B49B", "#A88F6E", "#7D6650",
    "#E6ECEF", "#C9D6DC", "#9DB4BF", "#5F7F8E", "#2F4E5C", "#1D2C35",
    "#EFE3E0", "#D9B8AE", "#B9806E", "#8A4F3E", "#E3E9DF", "#B6C7AE",
    "#7F9B78", "#4B6447", "#F1E6C8", "#DCC27A", "#2B2B2E", "#111214",
  ],
  ejemplo: true,
};

export const MARCAS = [
  { nombre: "Corian", texto: "La superficie sólida original de DuPont. Amplio catálogo y termoformado de alta precisión." },
  { nombre: "HI-MACS", texto: "Superficie de LX Hausys con colores translúcidos para piezas retroiluminadas." },
  { nombre: "Krion", texto: "Superficie de Porcelanosa con cualidades antibacterianas, 100% reciclable." },
  { nombre: "Gibraltar", texto: "Superficie sólida de Wilsonart, ideal para proyectos institucionales." },
  { nombre: "Formica", texto: "Línea de superficie sólida de Formica para cubiertas y mobiliario." },
];

/**
 * Valores típicos de la categoría (superficie sólida acrílica).
 * ⚠ Validar contra la ficha técnica de cada fabricante antes de publicar.
 */
export const DATOS_TECNICOS = [
  { propiedad: "Composición", valor: "Resina 100% acrílica con cargas minerales (trihidrato de alúmina)" },
  { propiedad: "Absorción de agua", valor: "< 0.1 %" },
  { propiedad: "Espesores comunes", valor: "6 y 12 mm" },
  { propiedad: "Temperatura de termoformado", valor: "150 a 165 °C" },
  { propiedad: "Densidad", valor: "≈ 1.7 g/cm³" },
  { propiedad: "Reparación", valor: "Lijado y pulido en sitio" },
];
