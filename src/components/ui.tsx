import Link from "next/link";
import type { ReactNode } from "react";
import type { Proyecto } from "@/data/proyectos";
import { aplicacionPorSlug } from "@/data/aplicaciones";

/* Botones: primario (acento) y secundario (contorno). */
const BASE = "inline-flex items-center justify-center min-h-[52px] px-7 rounded-full font-medium transition-colors";
export const btnPrimario = `${BASE} bg-quirofano text-blanco hover:bg-quirofano-oscuro`;
export const btnSecundario = `${BASE} border border-grafito/25 text-grafito hover:border-grafito`;

export function Contenedor({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-sitio px-6 lg:px-10 ${className}`}>{children}</div>;
}

export function TituloSeccion({ id, children, intro }: { id?: string; children: ReactNode; intro?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
        {children}
      </h2>
      {intro && <p className="mt-4 text-lg text-grafito-suave max-w-[40rem]">{intro}</p>}
    </div>
  );
}

/**
 * Marca visible de contenido de ejemplo. Se quita sola cuando el dato
 * real llega con `ejemplo: false`. Nada con esta etiqueta debe publicarse.
 */
export function Ejemplo({ className = "" }: { className?: string }) {
  return (
    <span
      title="Dato de ejemplo: pendiente de confirmar con el cliente"
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-quirofano/50 bg-bruma/60 px-2.5 py-0.5 text-[13px] font-medium text-quirofano-oscuro ${className}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-quirofano" />
      Ejemplo
    </span>
  );
}

/**
 * Hueco para una foto que aún no existe. Dice qué foto hace falta, para que
 * la lista de fotos pendientes salga del propio sitio.
 */
export function FotoPendiente({
  descripcion,
  className = "",
  tono = "#DCE3E6",
  video = false,
}: {
  descripcion: string;
  className?: string;
  tono?: string;
  video?: boolean;
}) {
  const tipo = video ? "Video pendiente" : "Foto pendiente";
  return (
    <div
      role="img"
      aria-label={`${tipo}: ${descripcion}`}
      className={`relative overflow-hidden rounded-[1.25rem] ${className}`}
      style={{ background: `linear-gradient(150deg, ${tono} 0%, #F7F9FA 55%, ${tono} 100%)` }}
    >
      {/* Curva de termoformado como marca de agua */}
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 95 H70 C90 95 88 40 120 40 H200" fill="none" stroke="#0E5C66" strokeOpacity="0.14" strokeWidth="1.2" />
      </svg>
      {video && (
        <span aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full bg-blanco/90 text-quirofano shadow-sm">
          <svg viewBox="0 0 24 24" className="h-6 w-6 translate-x-0.5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </span>
      )}
      <p className="absolute left-4 bottom-3 right-4 text-[13px] text-grafito-suave">{tipo}: {descripcion}</p>
    </div>
  );
}

export function TarjetaProyecto({ p }: { p: Proyecto }) {
  const app = aplicacionPorSlug(p.aplicacion);
  return (
    <Link href={`/proyectos/${p.slug}`} className="group block">
      <FotoPendiente descripcion={p.fotos[0]} className="aspect-[4/3]" />
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-medium group-hover:text-quirofano transition-colors">{p.titulo}</h3>
        {p.ejemplo && <Ejemplo className="shrink-0 mt-0.5" />}
      </div>
      <p className="mt-1 text-[15px] text-grafito-suave">
        {app?.titulo}, {p.ciudad}
      </p>
      <p className="text-[15px] text-grafito-suave">{p.material}</p>
    </Link>
  );
}

export function CtaCierre({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <section className="mt-28">
      <Contenedor>
        <div className="rounded-cove bg-quirofano text-blanco px-8 py-14 sm:px-14 sm:py-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">{titulo}</h2>
            <p className="mt-4 text-lg text-blanco/80 max-w-[36rem]">{texto}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/contacto" className={`${BASE} bg-blanco text-quirofano-oscuro hover:bg-bruma`}>
              Agende asesoría
            </Link>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
