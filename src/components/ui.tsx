import Link from "next/link";
import type { ReactNode } from "react";
import type { Proyecto } from "@/data/proyectos";
import { aplicacionPorSlug } from "@/data/aplicaciones";
import { medioPendiente } from "@/data/medios";
import { Imagen } from "./Imagen";
import { VideoLoop } from "./VideoLoop";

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

/** @deprecated usar Imagen o VideoLoop */
export function FotoPendiente({
  descripcion,
  className = "",
  video = false,
}: {
  descripcion: string;
  className?: string;
  tono?: string;
  video?: boolean;
}) {
  const medio = medioPendiente(descripcion);
  return video ? <VideoLoop medio={medio} className={className} /> : <Imagen medio={medio} className={className} />;
}

export function TarjetaProyecto({ p }: { p: Proyecto }) {
  const app = aplicacionPorSlug(p.aplicacion);
  return (
    <Link href={`/proyectos/${p.slug}`} className="group block">
      <div className="overflow-hidden rounded-[1.25rem]">
        <div className="motion-safe:group-hover:scale-[1.02] transition-transform duration-500">
          <Imagen medio={medioPendiente(p.fotos[0])} proporcion="4/3" />
        </div>
      </div>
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

export function PreguntaDestacada({
  pregunta,
  texto,
  href = "/contacto",
  cta = "Agendar asesoría",
  className = "",
}: {
  pregunta: string;
  texto: string;
  href?: string;
  cta?: string;
  className?: string;
}) {
  return (
    <div className={`rounded-cove bg-bruma px-8 py-12 sm:px-14 grid gap-8 lg:grid-cols-2 lg:items-center ${className}`}>
      <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-medium text-quirofano-oscuro">{pregunta}</p>
      <div>
        <p className="text-grafito-suave">{texto}</p>
        <Link href={href} className={`${btnPrimario} mt-6`}>
          {cta}
        </Link>
      </div>
    </div>
  );
}

export function CtaCierre({
  titulo,
  texto,
  principal = "asesoria",
}: {
  titulo: string;
  texto?: string;
  principal?: "asesoria" | "cotizar";
}) {
  const asesoria = { href: "/contacto", etiqueta: "Agendar asesoría" };
  const cotizar = { href: "/cotizar", etiqueta: "Cotizar mi proyecto" };
  const [uno, dos] = principal === "cotizar" ? [cotizar, asesoria] : [asesoria, cotizar];
  return (
    <section className="mt-28">
      <Contenedor>
        <div className="rounded-cove bg-quirofano text-blanco px-8 py-14 sm:px-14 sm:py-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">{titulo}</h2>
            {texto && <p className="mt-4 text-lg text-blanco/80 max-w-[36rem]">{texto}</p>}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href={uno.href} className={`${BASE} bg-blanco text-quirofano-oscuro hover:bg-bruma`}>
              {uno.etiqueta}
            </Link>
            <Link href={dos.href} className={`${BASE} border border-blanco/40 text-blanco hover:border-blanco`}>
              {dos.etiqueta}
            </Link>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
