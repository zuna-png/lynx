"use client";

import { useState } from "react";
import type { Proyecto } from "@/data/proyectos";
import type { AplicacionSlug } from "@/data/aplicaciones";
import { TarjetaProyecto } from "./ui";

type Opcion = { slug: AplicacionSlug; corto: string };

export default function FiltroProyectos({ proyectos, opciones }: { proyectos: Proyecto[]; opciones: Opcion[] }) {
  const [filtro, setFiltro] = useState<AplicacionSlug | "todos">("todos");
  const visibles = filtro === "todos" ? proyectos : proyectos.filter((p) => p.aplicacion === filtro);

  const chip = (activo: boolean) =>
    `min-h-[44px] px-5 rounded-full text-[15px] font-medium border transition-colors ${
      activo ? "bg-grafito text-blanco border-grafito" : "border-niebla text-grafito hover:border-grafito"
    }`;

  return (
    <>
      <div role="group" aria-label="Filtrar por aplicación" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={filtro === "todos"} onClick={() => setFiltro("todos")} className={chip(filtro === "todos")}>
          Todos
        </button>
        {opciones.map((o) => (
          <button
            key={o.slug}
            type="button"
            aria-pressed={filtro === o.slug}
            onClick={() => setFiltro(o.slug)}
            className={chip(filtro === o.slug)}
          >
            {o.corto}
          </button>
        ))}
      </div>

      <p className="mt-6 text-[15px] text-grafito-suave" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "proyecto" : "proyectos"}
      </p>

      <div className="mt-6 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
          <TarjetaProyecto key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
