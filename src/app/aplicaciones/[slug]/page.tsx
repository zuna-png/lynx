import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenedor, CtaCierre, TarjetaProyecto, TituloSeccion, btnPrimario, btnSecundario } from "@/components/ui";
import { Imagen } from "@/components/Imagen";
import { MEDIOS } from "@/data/medios";
import { APLICACIONES, aplicacionPorSlug } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return APLICACIONES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = aplicacionPorSlug((await params).slug);
  return a ? { title: `Superficie sólida para ${a.titulo.toLowerCase()}`, description: a.intro } : {};
}

export default async function AplicacionPagina({ params }: Props) {
  const a = aplicacionPorSlug((await params).slug);
  if (!a) notFound();
  const proyectos = PROYECTOS.filter((p) => p.aplicacion === a.slug);

  return (
    <>
      <Contenedor className="pt-12 sm:pt-16">
        <nav aria-label="Ruta" className="text-[15px] text-grafito-suave">
          <Link href="/aplicaciones" className="hover:text-grafito">Aplicaciones</Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-grafito">{a.titulo}</span>
        </nav>

        <div className="mt-8">
          <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            {a.titular}
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg sm:text-xl text-grafito-suave">{a.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/contacto?aplicacion=${a.slug}`} className={btnPrimario}>
              Agendar asesoría
            </Link>
            <Link href={`/cotizar?aplicacion=${a.slug}`} className={btnSecundario}>
              Cotizar mi proyecto
            </Link>
          </div>
        </div>

        <Imagen
          medio={MEDIOS.sectores[a.slug]}
          prioridad
          sizes="100vw"
          className="mt-12 aspect-[4/3] sm:aspect-[21/9]"
        />
      </Contenedor>

      {/* Problema */}
      <section className="mt-24 bg-grafito py-20 text-alba">
        <Contenedor>
          <p className="max-w-4xl font-display text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.015em]">
            {a.problema}
          </p>
        </Contenedor>
      </section>

      {/* Beneficios */}
      <section aria-labelledby="beneficios" className="mt-24">
        <Contenedor>
          <TituloSeccion id="beneficios">Por qué superficie sólida</TituloSeccion>
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {a.beneficios.map((b) => (
              <li key={b.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-xl font-medium">{b.titulo}</h3>
                <p className="mt-2 text-grafito-suave">{b.texto}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Piezas tipo */}
      <section aria-labelledby="piezas" className="mt-24">
        <Contenedor>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <TituloSeccion id="piezas" intro={a.piezasIntro}>
              Piezas que fabricamos
            </TituloSeccion>
            <ul className="grid sm:grid-cols-2 border-t border-niebla">
              {a.piezas.map((p) => (
                <li key={p} className="border-b border-niebla py-5 font-display text-lg sm:text-xl sm:odd:pr-6">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>

      {/* Proyectos */}
      {proyectos.length > 0 && (
        <section aria-labelledby="proyectos-sector" className="mt-24">
          <Contenedor>
            <TituloSeccion id="proyectos-sector">Proyectos en este sector</TituloSeccion>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {proyectos.map((p) => (
                <TarjetaProyecto key={p.slug} p={p} />
              ))}
            </div>
          </Contenedor>
        </section>
      )}

      <CtaCierre
        titulo="En conjunto con el distribuidor revisamos los planos de su proyecto para la entrega de cotización en 48 horas."
      />
    </>
  );
}
