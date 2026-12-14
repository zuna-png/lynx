"use client";

import { useEffect, useRef } from "react";

/**
 * Corte técnico de una cubierta de superficie sólida: zoclo curvo, cubierta,
 * lavabo integrado y canto termoformado. Todo es UN solo trazo cerrado:
 * la pieza no tiene juntas, y el dibujo tampoco.
 *
 * Espesor del material en el dibujo: 22 unidades.
 */
const PIEZA = [
  "M 40 262",
  "V 51",
  "A 11 11 0 0 1 62 51", // remate superior del zoclo
  "V 200",
  "A 40 40 0 0 0 102 240", // zoclo sanitario curvo
  "H 250",
  "C 270 240, 262 340, 340 340", // lavabo integrado, cara interior
  "C 418 340, 410 240, 430 240",
  "H 560",
  "A 11 11 0 0 1 560 262", // canto termoformado
  "H 452",
  "C 430 262, 440 362, 340 362", // lavabo, cara exterior
  "C 240 362, 250 262, 228 262",
  "Z",
].join(" ");

type Cota = { x1: number; y1: number; x2: number; y2: number; texto: string; anclaje?: "start" | "end" };

const COTAS: Cota[] = [
  { x1: 84, y1: 222, x2: 150, y2: 150, texto: "Zoclo curvo sin junta" },
  { x1: 340, y1: 362, x2: 340, y2: 400, texto: "Lavabo integrado" },
  { x1: 571, y1: 251, x2: 590, y2: 170, texto: "Canto termoformado", anclaje: "end" },
];

export default function CortePieza({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("corte-activo");
      return;
    }
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          el.classList.add("corte-activo");
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 430"
      className={className}
      role="img"
      aria-labelledby="corte-titulo"
    >
      <title id="corte-titulo">
        Corte de una cubierta LYNX en una sola pieza: zoclo curvo, lavabo integrado y canto
        termoformado, sin juntas.
      </title>

      {/* Muro */}
      <line x1="34" y1="16" x2="34" y2="300" className="stroke-niebla" strokeWidth="1" />
      {Array.from({ length: 14 }, (_, i) => (
        <line
          key={i}
          x1="34"
          y1={24 + i * 20}
          x2="22"
          y2={36 + i * 20}
          className="stroke-niebla"
          strokeWidth="1"
        />
      ))}

      <path d={PIEZA} className="corte-relleno fill-bruma" />
      <path
        d={PIEZA}
        pathLength={1}
        className="corte-linea stroke-quirofano"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <g className="corte-cota">
        {COTAS.map((c) => (
          <g key={c.texto}>
            <circle cx={c.x1} cy={c.y1} r="3" className="fill-grafito" />
            <line x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} className="stroke-grafito-suave" strokeWidth="1" />
            <text
              x={c.x2 + (c.anclaje === "end" ? 0 : 6)}
              y={c.y2 + (c.y2 > c.y1 ? 20 : -8)}
              textAnchor={c.anclaje ?? "start"}
              className="fill-grafito"
              style={{ font: "500 18px var(--font-body), sans-serif" }}
            >
              {c.texto}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
