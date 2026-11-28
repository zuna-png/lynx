import type { Config } from "tailwindcss";

// Paleta fría y mineral: el material es el protagonista.
// Quirófano (verde-azul quirúrgico) es el único acento; se reserva para
// acciones y para la línea del corte técnico.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        alba: "#F1F3F4", // fondo
        blanco: "#FFFFFF", // superficies
        grafito: {
          DEFAULT: "#1F2428", // texto
          suave: "#4A535A", // texto secundario (AA sobre alba)
        },
        niebla: "#C5CDD2", // líneas y bordes
        quirofano: {
          DEFAULT: "#0E5C66", // acento
          oscuro: "#0A454D",
        },
        bruma: "#D6E6E7", // tinte del acento
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        // Radio de termoformado: las piezas grandes usan una curva amplia,
        // los controles una pequeña. Nunca el mismo radio para todo.
        cove: "2.5rem",
      },
      maxWidth: {
        sitio: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
