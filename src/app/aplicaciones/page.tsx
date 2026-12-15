import type { Metadata } from "next";
import Link from "next/link";
import { Contenedor, CtaCierre } from "@/components/ui";
import { Imagen } from "@/components/Imagen";
import { MEDIOS } from "@/data/medios";
import { APLICACIONES } from "@/data/aplicaciones";

export const metadata: Metadata = {
  alternates: { canonical: "/aplicaciones" },
  title: "Aplicaciones",
  description:
    "Superficie sólida para salud y bienestar, hoteles, restaurantes, residencial, corporativo y comercial, donde la higiene, el tráfico o el diseño exigen más.",
};

export default function Aplicaciones() {
  return (
    <>
      <Contenedor className="inicio-pagina">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Aplicaciones ideales para una superficie sin juntas
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Donde la higiene, el tráfico o el diseño exigen más que una cubierta convencional.
        </p>

        <div className="tras-titulo grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {APLICACIONES.map((a) => (
            <Link key={a.slug} href={`/aplicaciones/${a.slug}`} className="group block">
              <div className="overflow-hidden rounded-[1.25rem]">
                <Imagen
                  medio={MEDIOS.sectores[a.slug]}
                  proporcion="3/2"
                  redondeo={false}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] group-hover:text-quirofano transition-colors">
                {a.titulo}
              </h2>
              <p className="mt-2 text-grafito-suave max-w-lg">{a.resumen}</p>
            </Link>
          ))}
        </div>
      </Contenedor>

      <CtaCierre
        titulo="Mi proyecto no encaja en ningún sector, ¿qué puedo hacer?"
        texto="Si se puede trazar, evaluamos su viabilidad técnica y analizamos la forma de materializarlo."
      />
    </>
  );
}
