"use client";

import { useMemo, useState } from "react";
import { CATALOGO, MARCAS, TONOS, type ColorCatalogo, type Tono } from "@/data/materiales";
import { Ejemplo } from "./ui";

const chip = (activo: boolean) =>
  `min-h-[44px] px-4 rounded-full text-[15px] font-medium border transition-colors ${
    activo ? "bg-grafito text-blanco border-grafito" : "border-niebla text-grafito hover:border-grafito"
  }`;

export default function ExploradorColor() {
  const [tono, setTono] = useState<Tono | "">("");
  const [marca, setMarca] = useState("");
  const [soloTermo, setSoloTermo] = useState(false);
  const [elegido, setElegido] = useState<ColorCatalogo | null>(null);

  const visibles = useMemo(
    () =>
      CATALOGO.colores.filter(
        (c) => (!tono || c.tono === tono) && (!marca || c.marca === marca) && (!soloTermo || c.termoformable),
      ),
    [tono, marca, soloTermo],
  );

  return (
    <div>
      {CATALOGO.ejemplo && <Ejemplo className="mb-6" />}

      <div className="space-y-4">
        <div role="group" aria-label="Filtrar por tono" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!tono} onClick={() => setTono("")} className={chip(!tono)}>Todos los tonos</button>
          {TONOS.map((t) => (
            <button key={t} type="button" aria-pressed={tono === t} onClick={() => setTono(t)} className={chip(tono === t)}>{t}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-3 text-[15px]">
            <span className="font-medium">Marca</span>
            <select
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              className="min-h-[44px] rounded-full border border-niebla bg-blanco px-4 focus:border-quirofano focus:outline-none focus:ring-2 focus:ring-quirofano/25"
            >
              <option value="">Todas</option>
              {MARCAS.map((m) => <option key={m.nombre}>{m.nombre}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[15px]">
            <input type="checkbox" checked={soloTermo} onChange={(e) => setSoloTermo(e.target.checked)} className="h-4 w-4 accent-quirofano" />
            Solo termoformables
          </label>
        </div>
      </div>

      <p className="mt-6 text-[15px] text-grafito-suave" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "color" : "colores"}
      </p>

      {visibles.length === 0 ? (
        <div className="mt-6 rounded-[1.25rem] bg-blanco p-8">
          <p className="font-medium">Ningún color cumple esos filtros.</p>
          <button type="button" onClick={() => { setTono(""); setMarca(""); setSoloTermo(false); }} className="mt-2 text-quirofano underline underline-offset-2">
            Quitar filtros
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-5 lg:grid-cols-8">
          {visibles.map((c) => (
            <li key={`${c.marca}-${c.nombre}`}>
              <button
                type="button"
                onClick={() => setElegido(c)}
                aria-pressed={elegido === c}
                className="group block w-full text-left"
              >
                <span
                  className={`block aspect-square rounded-[1.25rem] ring-1 ring-grafito/10 transition-shadow ${elegido === c ? "ring-2 ring-quirofano ring-offset-2 ring-offset-alba" : "group-hover:ring-grafito/30"}`}
                  style={{
                    background:
                      c.tono === "Translúcidos"
                        ? `radial-gradient(circle at 50% 40%, #FFFFFF 0%, ${c.hex} 70%)`
                        : c.hex,
                  }}
                />
                <span className="mt-3 block font-medium">{c.nombre}</span>
                <span className="block text-[15px] text-grafito-suave">{c.marca}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {elegido && (
        <div role="status" className="mt-10 rounded-[1.25rem] bg-blanco p-6 sm:p-8 flex flex-wrap items-center gap-6">
          <span className="h-16 w-16 rounded-2xl ring-1 ring-grafito/10" style={{ background: elegido.hex }} />
          <div className="flex-1 min-w-[12rem]">
            <p className="font-display text-xl font-medium">{elegido.nombre}</p>
            <p className="text-[15px] text-grafito-suave">
              {elegido.marca}, {elegido.tono.toLowerCase()}, {elegido.termoformable ? "termoformable" : "solo piezas planas"}
            </p>
          </div>
          <p className="text-[15px] text-grafito-suave max-w-xs">
            Los colores en pantalla son aproximados. Pida la muestra física a su distribuidor.
          </p>
        </div>
      )}
    </div>
  );
}
