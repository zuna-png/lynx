"use client";

import { useState } from "react";
import type { Proyecto } from "@/data/proyectos";
import type { AplicacionSlug } from "@/data/aplicaciones";
import Link from "next/link";
import { Imagen } from "./Imagen";
import { Ejemplo } from "./ui";
import { medioPendiente } from "@/data/medios";

type Opcion = { slug: AplicacionSlug; corto: string };

export default function FiltroProyectos({ proyectos, opciones }: { proyectos: Proyecto[]; opciones: Opcion[] }) {
  const [filtro, setFiltro] = useState<AplicacionSlug | "todos">("todos");
  const visibles = filtro === "todos" ? proyectos : proyectos.filter((p) => p.aplicacion === filtro);

  const ancha = visibles.length >= 2 && (visibles.length + 1) % 3 === 0;

  const sector = new Map(opciones.map((o) => [o.slug, o.corto]));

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

      <div className="mt-6 grid gap-x-8 gap-y-14 items-start sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p, i) => (
          <Link
            key={p.slug}
            href={`/proyectos/${p.slug}`}
            className={`group block ${ancha && i === 0 ? "lg:col-span-2" : ""}`}
          >
            <div className="overflow-hidden rounded-[1.25rem]">
              <div className="motion-safe:group-hover:scale-[1.02] transition-transform duration-500">
                <Imagen
                  medio={medioPendiente(p.fotos[0])}
                  proporcion={ancha && i === 0 ? "21/9" : "4/3"}
                  sizes={ancha && i === 0 ?"(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  redondeo={false}
                />
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-medium group-hover:text-quirofano transition-colors">{p.titulo}</h3>
                <p className="mt-1 text-[15px] text-grafito-suave">
                  {sector.get(p.aplicacion)}, {p.ciudad}
                </p>
              </div>
              {p.ejemplo && <Ejemplo className="shrink-0 mt-0.5" />}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
