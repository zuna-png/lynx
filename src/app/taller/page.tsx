import type { Metadata } from "next";
import Link from "next/link";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion, btnPrimario, btnSecundario } from "@/components/ui";
import { Imagen } from "@/components/Imagen";
import { VideoLoop } from "@/components/VideoLoop";
import { MEDIOS } from "@/data/medios";
import { CIFRAS, GARANTIAS_TALLER, PROCESO } from "@/data/taller";

export const metadata: Metadata = {
  title: "Taller e instalación",
  description:
    "Del plano a la instalación, un proceso ejecutado íntegramente por nuestro equipo: corte, termoformado, postformado, unión, pulido e instalación certificada.",
};

export default function Taller() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Del plano a la instalación, un proceso ejecutado íntegramente por nuestro equipo
        </h1>
        <p className="mt-6 max-w-[42rem] text-lg sm:text-xl text-grafito-suave">
          Como atelier de manufactura arquitectónica de alta precisión, asumimos cada etapa sin intermediarios: cortamos,
          postformamos, unimos e instalamos la superficie sólida con especialistas propios y certificados para asegurar
          la fidelidad exacta a los planos de su proyecto.
        </p>

        <VideoLoop medio={MEDIOS.procesoVideo} className="mt-14 aspect-[16/9] sm:aspect-[21/9]" />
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
          <TituloSeccion id="proceso">Así trabajamos</TituloSeccion>
          <ol className="mt-12 space-y-16">
            {PROCESO.map((paso, i) => (
              <li key={paso.titulo} className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="font-display text-5xl font-semibold text-quirofano tabular-nums">{i + 1}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.02em]">{paso.titulo}</h3>
                  <p className="mt-4 text-lg text-grafito-suave max-w-[34rem]">{paso.detalle}</p>
                </div>
                <Imagen medio={MEDIOS.pasos[i]} proporcion="4/3" />
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Garantías */}
      <section aria-labelledby="garantias" className="mt-28 bg-blanco py-24">
        <Contenedor>
          <TituloSeccion id="garantias">Garantizamos</TituloSeccion>
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {GARANTIAS_TALLER.map((g) => (
              <li key={g.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-2xl font-medium">{g.titulo}</h3>
                <p className="mt-3 text-grafito-suave">{g.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/recursos#garantia" className={btnSecundario}>Términos de garantía</Link>
            <Link href="/proyectos" className={btnPrimario}>Proyectos finalizados</Link>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿La pieza que tengo en mente se puede hacer?"
        texto="Compártanos el diseño. Analizamos su geometría y definimos la solución de postformado y uniones para materializarla con exactitud."
      />
    </>
  );
}
