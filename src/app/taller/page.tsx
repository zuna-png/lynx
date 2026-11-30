import type { Metadata } from "next";
import Link from "next/link";
import { Contenedor, CtaCierre, Ejemplo, FotoPendiente, TituloSeccion, btnPrimario, btnSecundario } from "@/components/ui";
import { CIFRAS, GARANTIAS_TALLER, PROCESO } from "@/data/taller";

export const metadata: Metadata = {
  title: "Taller e instalación",
  description:
    "Taller propio de termoformado e instaladores certificados. Del corte a la instalación, el mismo equipo garantiza un acabado monolítico sin juntas.",
};

export default function Taller() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          El mismo equipo que fabrica la pieza, la instala.
        </h1>
        <p className="mt-6 max-w-[42rem] text-lg sm:text-xl text-grafito-suave">
          La instalación de superficie sólida es un oficio de precisión. Por eso no la subcontratamos: cortamos,
          termoformamos, unimos e instalamos con personal propio y certificado.
        </p>

        <FotoPendiente video descripcion="timelapse de termoformado y pulido en taller (30–60 s, sin audio)" className="mt-14 aspect-[16/9] sm:aspect-[21/9]" />
      </Contenedor>

      {/* Cifras */}
      <section aria-label="El taller en números" className="mt-20">
        <Contenedor>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 border-t border-niebla pt-10">
            {CIFRAS.items.map((c) => (
              <li key={c.etiqueta}>
                <p className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold tracking-[-0.02em] text-quirofano tabular-nums">{c.valor}</p>
                <p className="mt-1 text-grafito-suave">{c.etiqueta}</p>
              </li>
            ))}
          </ul>
          {CIFRAS.ejemplo && <Ejemplo className="mt-6" />}
        </Contenedor>
      </section>

      {/* Proceso detallado */}
      <section aria-labelledby="proceso" className="mt-28">
        <Contenedor>
          <TituloSeccion id="proceso">Cómo trabajamos</TituloSeccion>
          <ol className="mt-12 space-y-16">
            {PROCESO.map((paso, i) => (
              <li key={paso.titulo} className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="font-display text-5xl font-semibold text-quirofano tabular-nums">{i + 1}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.02em]">{paso.titulo}</h3>
                  <p className="mt-4 text-lg text-grafito-suave max-w-[34rem]">{paso.detalle}</p>
                </div>
                <FotoPendiente descripcion={`${paso.titulo.toLowerCase()} en taller`} className="aspect-[4/3]" />
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Garantías */}
      <section aria-labelledby="garantias" className="mt-28 bg-blanco py-24">
        <Contenedor>
          <TituloSeccion id="garantias" intro="Lo que nos comprometemos a entregar en cada obra.">
            Lo que garantizamos
          </TituloSeccion>
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {GARANTIAS_TALLER.map((g) => (
              <li key={g.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-2xl font-medium">{g.titulo}</h3>
                <p className="mt-3 text-grafito-suave">{g.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/recursos#garantia" className={btnSecundario}>Ver términos de garantía</Link>
            <Link href="/proyectos" className={btnPrimario}>Ver proyectos terminados</Link>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿Una pieza que nadie más se atreve a hacer?"
        texto="Tráiganos el diseño. Le decimos cómo termoformarla y dónde poner las uniones para que no se vean."
      />
    </>
  );
}
