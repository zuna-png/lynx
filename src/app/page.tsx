import Link from "next/link";
import Hero from "@/components/Hero";
import { Contenedor, CtaCierre, Ejemplo, TarjetaProyecto, TituloSeccion, btnSecundario } from "@/components/ui";
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";
import { CONTRACT, CUSTOM, MARCAS } from "@/data/materiales";

const PROPIEDADES = [
  { titulo: "No porosa", dato: "Absorción < 0.1 %", texto: "Bacterias, hongos y olores no tienen dónde instalarse." },
  { titulo: "Termoformable", dato: "Se curva a 150–165 °C", texto: "Curvas, cantos y volúmenes imposibles en piedra." },
  { titulo: "Juntas invisibles", dato: "Unión química y pulido", texto: "Piezas de cualquier largo que se leen como una sola." },
  { titulo: "Reparable en sitio", dato: "Lijado y pulido", texto: "Rayones y golpes desaparecen sin cambiar la pieza." },
];

// El proceso sí es una secuencia: se numera.
const PROCESO = [
  { titulo: "Asesoría y diseño", texto: "Revisamos planos con el arquitecto y su distribuidor, y proponemos despiece y uniones." },
  { titulo: "Corte y despiece", texto: "Cortamos en taller con tolerancias de fábrica." },
  { titulo: "Termoformado", texto: "Calentamos y curvamos el material en moldes hechos para cada pieza." },
  { titulo: "Unión y pulido", texto: "Fundimos las uniones y pulimos hasta que desaparecen." },
  { titulo: "Instalación certificada", texto: "Nuestros instaladores entregan en obra. Sin subcontratos." },
];

export default function Inicio() {
  const destacados = PROYECTOS.filter((p) => p.destacado).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Propiedades */}
      <section aria-labelledby="propiedades" className="mt-28">
        <Contenedor>
          <TituloSeccion id="propiedades" intro="Resina acrílica con cargas minerales. Lo que la piedra y el cuarzo no pueden hacer.">
            Un material que se comporta como una sola pieza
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
            Conocer el material
          </Link>
        </Contenedor>
      </section>

      {/* Aplicaciones */}
      <section aria-labelledby="aplicaciones" className="mt-28">
        <Contenedor>
          <TituloSeccion id="aplicaciones">Dónde trabaja una superficie sin juntas</TituloSeccion>
          <ul className="mt-10 border-t border-niebla">
            {APLICACIONES.map((a) => (
              <li key={a.slug} className="border-b border-niebla">
                <Link
                  href={`/aplicaciones/${a.slug}`}
                  className="group grid gap-2 py-7 sm:py-9 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-8"
                >
                  <span className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium tracking-[-0.02em] group-hover:text-quirofano transition-colors">
                    {a.titulo}
                  </span>
                  <span className="text-grafito-suave max-w-md">{a.piezas.slice(0, 3).join(", ")}.</span>
                  <svg viewBox="0 0 24 24" className="hidden sm:block h-7 w-7 text-grafito-suave group-hover:text-quirofano transition-colors" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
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
      <section aria-labelledby="proceso" className="mt-28 bg-blanco py-24">
        <Contenedor>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <TituloSeccion
                id="proceso"
                intro="El termoformado exige precisión casi escultórica. Por eso no lo subcontratamos: el mismo equipo corta, curva, une e instala."
              >
                Del taller a la obra
              </TituloSeccion>
              <Link href="/taller" className={`${btnSecundario} mt-8`}>Conocer el taller</Link>
            </div>
            <ol className="border-t border-niebla">
              {PROCESO.map((paso, i) => (
                <li key={paso.titulo} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-niebla py-6">
                  <span className="font-display text-2xl font-medium text-quirofano tabular-nums">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-medium">{paso.titulo}</h3>
                    <p className="mt-1 text-grafito-suave">{paso.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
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
            <p className="font-display text-xl sm:text-2xl text-grafito-suave">
              {MARCAS.map((m) => m.nombre).join("   /   ")}
            </p>
            <Link href="/materiales" className={btnSecundario}>Ver colores y marcas</Link>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿Tiene un proyecto que exige una superficie perfecta?"
        texto="Cuéntenos de su proyecto. Lo canalizamos con su distribuidor autorizado y recibe cotización en 48 horas o menos."
      />
    </>
  );
}
