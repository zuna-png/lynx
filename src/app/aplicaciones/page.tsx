import type { Metadata } from "next";
import Link from "next/link";
import { Contenedor, CtaCierre, FotoPendiente } from "@/components/ui";
import { APLICACIONES } from "@/data/aplicaciones";

export const metadata: Metadata = {
  title: "Aplicaciones",
  description:
    "Superficie sólida para salud, residencial de lujo, corporativo y retail, hospitality y educación.",
};

export default function Aplicaciones() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Una superficie continua para cada sector
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Donde la higiene, el tráfico o el diseño exigen más que una cubierta convencional.
        </p>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {APLICACIONES.map((a) => (
            <Link key={a.slug} href={`/aplicaciones/${a.slug}`} className="group block">
              <FotoPendiente descripcion={`${a.piezas[0].toLowerCase()} terminada`} className="aspect-[16/10]" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] group-hover:text-quirofano transition-colors">
                {a.titulo}
              </h2>
              <p className="mt-2 text-grafito-suave max-w-lg">{a.intro}</p>
            </Link>
          ))}
        </div>
      </Contenedor>

      <CtaCierre
        titulo="¿Su proyecto no encaja en un sector?"
        texto="Si se puede dibujar, casi siempre se puede termoformar. Cuéntenos qué necesita."
      />
    </>
  );
}
