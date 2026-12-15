import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contenedor, CtaCierre, Ejemplo, TarjetaProyecto, TituloSeccion } from "@/components/ui";
import { Imagen } from "@/components/Imagen";
import { medioPendiente } from "@/data/medios";
import { PROYECTOS, proyectoPorSlug } from "@/data/proyectos";
import { aplicacionPorSlug } from "@/data/aplicaciones";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROYECTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = proyectoPorSlug((await params).slug);
  if (!p) return {};
  const app = aplicacionPorSlug(p.aplicacion);
  return {
    title: p.titulo,
    description: `${p.resumen} Proyecto de ${app?.titulo.toLowerCase() ?? "superficie sólida"} en ${p.ciudad}, fabricado e instalado por LYNX.`,
    alternates: { canonical: `/proyectos/${p.slug}` },
    // Los proyectos de ejemplo no se indexan.
    ...(p.ejemplo ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ProyectoPagina({ params }: Props) {
  const p = proyectoPorSlug((await params).slug);
  if (!p) notFound();
  const app = aplicacionPorSlug(p.aplicacion)!;
  const relacionados = PROYECTOS.filter((o) => o.aplicacion === p.aplicacion && o.slug !== p.slug).slice(0, 3);

  const ficha: [string, string][] = [
    ["Aplicación", app.titulo],
    ["Ubicación", p.ciudad],
    ["Año", String(p.anio)],
    ["Material", p.material],
    ...(p.m2 ? ([["Superficie", `${p.m2} m²`]] as [string, string][]) : []),
    ...(p.cliente ? ([["Cliente", p.cliente]] as [string, string][]) : []),
  ];

  return (
    <>
      <Contenedor className="inicio-pagina">
        <nav aria-label="Ruta" className="text-[15px] text-grafito-suave">
          <Link href="/proyectos" className="hover:text-grafito">Proyectos</Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-grafito">{p.titulo}</span>
        </nav>

        <div className="mt-8 flex flex-wrap items-start gap-4">
          <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">{p.titulo}</h1>
          {p.ejemplo && <Ejemplo className="mt-3" />}
        </div>
        <p className="mt-5 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">{p.resumen}</p>

        <Imagen medio={medioPendiente(p.fotos[0])} prioridad className="mt-10 aspect-[3/2] sm:aspect-[21/9]" />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
          <dl className="border-t border-niebla self-start">
            {ficha.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-niebla py-4 text-[15px]">
                <dt className="text-grafito-suave">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.015em]">El reto</h2>
              <p className="mt-3 text-lg text-grafito-suave max-w-[40rem]">{p.reto}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.015em]">La solución</h2>
              <p className="mt-3 text-lg text-grafito-suave max-w-[40rem]">{p.solucion}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.015em]">Piezas</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.piezas.map((pz) => (
                  <li key={pz} className="rounded-full bg-blanco px-4 py-2 text-[15px]">{pz}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {p.fotos.length > 1 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
            {p.fotos.slice(1).map((f) => (
              <Imagen key={f} medio={medioPendiente(f)} proporcion="4/3" sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        )}
      </Contenedor>

      {relacionados.length > 0 && (
        <section aria-labelledby="relacionados" className="seccion">
          <Contenedor>
            <TituloSeccion id="relacionados">Más proyectos de {app.titulo.toLowerCase()}</TituloSeccion>
            <div className="tras-titulo grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((r) => (
                <TarjetaProyecto key={r.slug} p={r} />
              ))}
            </div>
          </Contenedor>
        </section>
      )}

      <CtaCierre
        titulo="¿Un proyecto parecido?"
        texto="Cuéntenos qué necesita. Su distribuidor autorizado le entrega la cotización en 48 horas."
        principal="cotizar"
      />
    </>
  );
}
