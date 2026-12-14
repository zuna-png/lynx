"use client";

import Link from "next/link";
import { useState } from "react";
import { DISTRIBUIDORES, ESTADOS, SIN_DISTRIBUIDOR, distribuidorPorEstado } from "@/data/distribuidores";
import { btnPrimario, Ejemplo } from "./ui";

export default function Localizador() {
  const [estado, setEstado] = useState("");
  const d = estado ? distribuidorPorEstado(estado) : undefined;

  return (
    <div className="rounded-cove bg-blanco p-6 sm:p-10">
      <label htmlFor="estado-localizador" className="font-display text-xl font-medium">
        ¿En qué estado está su proyecto?
      </label>
      <select
        id="estado-localizador"
        value={estado}
        onChange={(e) => setEstado(e.target.value)}
        className="mt-4 block w-full max-w-md min-h-[52px] rounded-xl border border-niebla bg-alba px-4 text-[16px] focus:border-quirofano focus:outline-none focus:ring-2 focus:ring-quirofano/25"
      >
        <option value="">Elija un estado</option>
        {ESTADOS.map((e) => <option key={e}>{e}</option>)}
      </select>

      <div aria-live="polite" className="mt-8">
        {estado && d && (
          <div className="border-t border-niebla pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-semibold tracking-[-0.015em]">{d.nombre}</h3>
              {d.ejemplo && <Ejemplo />}
            </div>
            <p className="mt-1 text-grafito-suave">Distribuidor autorizado en {d.estados.join(", ")}.</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3 text-[15px]">
              <div><dt className="text-grafito-suave">Teléfono</dt><dd className="font-medium">{d.telefono}</dd></div>
              <div><dt className="text-grafito-suave">Correo</dt><dd className="font-medium break-all">{d.email}</dd></div>
              <div><dt className="text-grafito-suave">Dirección</dt><dd className="font-medium">{d.direccion}</dd></div>
            </dl>
            <Link href={`/cotizar?distribuidor=${d.id}`} className={`${btnPrimario} mt-8`}>Cotizar mi proyecto con {d.nombre}</Link>
          </div>
        )}
        {estado && !d && (
          <div className="border-t border-niebla pt-8">
            <h3 className="text-2xl font-semibold tracking-[-0.015em]">Aún no tenemos distribuidor en {estado}.</h3>
            <p className="mt-2 text-grafito-suave max-w-[36rem]">
              Su proyecto lo atiende {SIN_DISTRIBUIDOR}. Solicite su cotización y lo contactamos.
            </p>
            <Link href="/cotizar" className={`${btnPrimario} mt-6`}>Cotizar mi proyecto</Link>
          </div>
        )}
        {!estado && (
          <p className="text-[15px] text-grafito-suave">
            {DISTRIBUIDORES.length} distribuidores autorizados en {new Set(DISTRIBUIDORES.flatMap((x) => x.estados)).size} estados.
          </p>
        )}
      </div>
    </div>
  );
}
