import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenedor, CtaCierre, FotoPendiente, TarjetaProyecto, TituloSeccion, btnPrimario } from "@/components/ui";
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

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              {a.titular}
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg sm:text-xl text-grafito-suave">{a.intro}</p>
            <Link href={`/contacto?aplicacion=${a.slug}`} className={`${btnPrimario} mt-10`}>
              Agende asesoría para {a.titulo.toLowerCase()}
            </Link>
          </div>
          <FotoPendiente descripcion={`${a.piezas[0].toLowerCase()} en uso`} className="aspect-[4/3]" />
        </div>
      </Contenedor>

      {/* Problema */}
      <section className="mt-24 bg-blanco py-20">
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
            <TituloSeccion id="piezas" intro="Las piezas que más fabricamos para este sector. Todas se hacen a medida.">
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
            <TituloSeccion id="proyectos-sector">Proyectos de {a.titulo.toLowerCase()}</TituloSeccion>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {proyectos.map((p) => (
                <TarjetaProyecto key={p.slug} p={p} />
              ))}
            </div>
          </Contenedor>
        </section>
      )}

      <CtaCierre
        titulo={`¿Proyecto de ${a.titulo.toLowerCase()} en puerta?`}
        texto="Revisamos sus planos con usted y con su distribuidor autorizado. Cotización en 48 horas o menos."
      />
    </>
  );
}
