import Link from "next/link";
import Hero from "@/components/Hero";
import CortePieza from "@/components/CortePieza";
import { FilaMarcas } from "@/components/FilaMarcas";
import { Imagen } from "@/components/Imagen";
import { VideoLoop } from "@/components/VideoLoop";
import { Contenedor, CtaCierre, Ejemplo, PreguntaDestacada, TarjetaProyecto, TituloSeccion, btnSecundario } from "@/components/ui";
import { MEDIOS } from "@/data/medios";
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";
import { CONTRACT, CUSTOM, MARCAS } from "@/data/materiales";
import { PROCESO } from "@/data/taller";

const PROPIEDADES = [
  { titulo: "No porosa", dato: "Absorción < 0.1 %", texto: "No absorbe líquidos, resiste manchas difíciles e inhibe la proliferación de bacterias y hongos." },
  { titulo: "Termoformable", dato: "Se curva a 150–165 °C", texto: "Libertad total para crear curvas, cantos y volúmenes orgánicos." },
  { titulo: "Uniones invisibles", dato: "Unión química y pulido", texto: "Superficies de cualquier largo sin juntas ni bordes visibles." },
  { titulo: "Terminado y reparación en sitio", dato: "Lijado y pulido", texto: "Rayones y golpes se eliminan fácilmente sin cambiar la pieza." },
];


export default function Inicio() {
  const destacados = PROYECTOS.filter((p) => p.destacado).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Qué es */}
      <section aria-labelledby="que-es" className="mt-28">
        <Contenedor>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 id="que-es" className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
                ¿Qué es la superficie sólida?
              </h2>
              <p className="mt-4 text-lg text-grafito-suave max-w-[40rem]">
                Es el material que resulta de una mezcla homogénea de resina acrílica y cargas minerales. Por su nula porosidad es higiénica y de fácil mantenimiento. Se trabaja con herramienta similar a la de carpintería y se moldea con calor. Permite unir piezas y tarjas o lavabos de forma continua. Reparable en el 99 % de los casos.
              </p>
            </div>
            <div className="rounded-cove bg-blanco p-6 sm:p-10">
              <CortePieza className="w-full h-auto" />
            </div>
          </div>
          <PreguntaDestacada
            className="mt-12"
            pregunta="¿Es el material adecuado para mi proyecto?"
            texto="Le ayudamos a definirlo revisando los planos de su proyecto. Sin compromiso."
          />
        </Contenedor>
      </section>

      {/* Propiedades */}
      <section aria-labelledby="propiedades" className="mt-28">
        <Contenedor>
          <TituloSeccion id="propiedades" intro="Resina acrílica con cargas minerales para lograr diseños exclusivos y a la medida en ambientes de alto tráfico que requieren asepsia y fácil limpieza.">
            Un material que actúa como una sola pieza
          </TituloSeccion>
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {PROPIEDADES.map((p) => (
              <li key={p.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-2xl font-medium">{p.titulo}</h3>
                <p className="mt-1 text-[15px] font-medium text-quirofano">{p.dato}</p>
                <p className="mt-3 text-grafito-suave">{p.texto}</p>
              </li>
            ))}
          </ul>
          <Link href="/superficie-solida" className={`${btnSecundario} mt-12`}>
            Conocer la superficie sólida
          </Link>
        </Contenedor>
      </section>

      {/* Aplicaciones */}
      <section aria-labelledby="aplicaciones" className="mt-28">
        <Contenedor>
          <TituloSeccion id="aplicaciones">Aplicaciones ideales para una superficie sin juntas</TituloSeccion>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {APLICACIONES.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/aplicaciones/${a.slug}`}
                  className="group block rounded-cove focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-quirofano"
                >
                  <div className="overflow-hidden rounded-[1.25rem]">
                    <Imagen
                      medio={MEDIOS.sectores[a.slug]}
                      proporcion="4/3"
                      className="transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium group-hover:text-quirofano transition-colors">
                    {a.titulo}
                  </h3>
                  <p className="mt-2 text-grafito-suave">{a.resumen}</p>
                </Link>
              </li>
            ))}
          </ul>
          <PreguntaDestacada
            className="mt-12"
            pregunta="Mi proyecto no encaja en ningún sector, ¿qué puedo hacer?"
            texto="Si se puede trazar, evaluamos su viabilidad técnica y analizamos la forma de materializarlo."
          />
        </Contenedor>
      </section>

      {/* Proyectos destacados */}
      <section aria-labelledby="proyectos" className="mt-28">
        <Contenedor>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <TituloSeccion id="proyectos">Proyectos</TituloSeccion>
            <Link href="/proyectos" className={btnSecundario}>Ver todos los proyectos</Link>
          </div>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.map((p) => (
              <TarjetaProyecto key={p.slug} p={p} />
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Proceso */}
      <section aria-labelledby="proceso" className="mt-28 bg-grafito text-alba py-24">
        <Contenedor>
          <div className="max-w-3xl">
            <h2 id="proceso" className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-blanco">
              Del taller a la obra
            </h2>
            <p className="mt-4 text-lg text-alba/80 max-w-[40rem]">
              El termoformado y el postformado exigen precisión casi escultórica. Por eso el mismo equipo corta, conforma, une e instala.
            </p>
          </div>
          <VideoLoop medio={MEDIOS.procesoVideo} proporcion="16/9" tono="oscuro" className="mt-12" />
          <ol className="mt-12 border-t border-blanco/15">
            {PROCESO.map((paso, i) => (
              <li key={paso.titulo} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-blanco/15 py-6">
                <span className="font-display text-2xl font-medium text-bruma tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-medium text-blanco">{paso.titulo}</h3>
                  <p className="mt-1 text-alba/75">{paso.corto}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/taller"
            className="mt-10 inline-flex items-center justify-center min-h-[52px] px-7 rounded-full border border-blanco/40 text-blanco font-medium hover:border-blanco transition-colors"
          >
            Conocer el taller
          </Link>
        </Contenedor>
      </section>

      {/* Materiales */}
      <section aria-labelledby="materiales" className="mt-28">
        <Contenedor>
          <TituloSeccion id="materiales">Dos líneas, cinco marcas</TituloSeccion>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-cove bg-blanco p-8 sm:p-10">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-medium">{CONTRACT.titulo}</h3>
                {CONTRACT.ejemplo && <Ejemplo />}
              </div>
              <p className="mt-2 text-grafito-suave">{CONTRACT.resumen}</p>
              <ul className="mt-8 grid grid-cols-7 gap-2">
                {CONTRACT.colores.map((c) => (
                  <li key={c.nombre} title={c.nombre}>
                    <span className="block aspect-square rounded-full ring-1 ring-grafito/10" style={{ background: c.hex }} />
                    <span className="sr-only">{c.nombre}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-cove bg-blanco p-8 sm:p-10">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-medium">{CUSTOM.titulo}</h3>
                {CUSTOM.ejemplo && <Ejemplo />}
              </div>
              <p className="mt-2 text-grafito-suave">{CUSTOM.resumen}</p>
              <div className="mt-8 flex h-12 overflow-hidden rounded-full ring-1 ring-grafito/10" aria-hidden>
                {CUSTOM.muestra.map((hex) => (
                  <span key={hex} className="flex-1" style={{ background: hex }} />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-niebla pt-8">
            <FilaMarcas marcas={MARCAS} />
            <Link href="/materiales" className={btnSecundario}>Ver colores y marcas</Link>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        principal="cotizar"
        titulo="¿Tiene un proyecto que exige una superficie perfecta?"
        texto="Cuéntenos de su proyecto. Su distribuidor autorizado le entrega la cotización en 48 horas."
      />
    </>
  );
}
