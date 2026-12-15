import type { Metadata } from "next";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion } from "@/components/ui";
import { Boton } from "@/components/Boton";
import { Imagen } from "@/components/Imagen";
import { VideoLoop } from "@/components/VideoLoop";
import { MEDIOS } from "@/data/medios";
import { CIFRAS, GARANTIAS_TALLER, PROCESO } from "@/data/taller";

export const metadata: Metadata = {
  alternates: { canonical: "/taller" },
  title: "Taller e instalación",
  description:
    "Del plano a la instalación, un proceso ejecutado íntegramente por nuestro equipo: corte, termoformado, postformado, unión, pulido e instalación certificada.",
};

export default function Taller() {
  return (
    <>
      <Contenedor className="inicio-pagina">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Del plano a la instalación, un proceso ejecutado íntegramente por nuestro equipo
        </h1>
        <p className="mt-6 max-w-[42rem] text-lg sm:text-xl text-grafito-suave">
          Como atelier de manufactura arquitectónica de alta precisión, asumimos cada etapa sin intermediarios: cortamos,
          postformamos, unimos e instalamos la superficie sólida con especialistas propios y certificados para asegurar
          la fidelidad exacta a los planos de su proyecto.
        </p>

        <VideoLoop medio={MEDIOS.procesoVideo} className="tras-titulo aspect-[16/9] sm:aspect-[21/9]" />
      </Contenedor>

      {/* Cifras */}
      <section aria-label="El taller en números" className="seccion">
        <Contenedor>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-niebla pt-8">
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
      <section aria-labelledby="proceso" className="seccion">
        <Contenedor>
          <TituloSeccion id="proceso">Así trabajamos</TituloSeccion>
          <ol className="tras-titulo border-t border-niebla">
            {PROCESO.map((paso, i) => (
              <li
                key={paso.titulo}
                className="grid grid-cols-[2.5rem_1fr] items-start gap-x-4 gap-y-4 border-b border-niebla py-6 sm:grid-cols-[3rem_1fr_11rem] sm:gap-x-6 lg:grid-cols-[3.5rem_1fr_14rem] lg:gap-x-8"
              >
                <p className="font-display text-3xl font-semibold text-quirofano tabular-nums leading-none">{i + 1}</p>
                <div>
                  <h3 className="font-display text-xl font-medium lg:text-2xl">{paso.titulo}</h3>
                  <p className="mt-2 text-grafito-suave max-w-[40rem]">{paso.detalle}</p>
                </div>
                <div className="col-start-2 sm:col-start-3 sm:row-start-1 w-40 sm:w-full">
                  <Imagen medio={MEDIOS.pasos[i]} proporcion="4/3" sizes="(min-width: 1024px) 14rem, 11rem" />
                </div>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Garantías */}
      <section aria-labelledby="garantias" className="banda bg-blanco">
        <Contenedor>
          <TituloSeccion id="garantias">Garantizamos</TituloSeccion>
          <ul className="tras-titulo grid gap-8 sm:grid-cols-3">
            {GARANTIAS_TALLER.map((g) => (
              <li key={g.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-2xl font-medium">{g.titulo}</h3>
                <p className="mt-3 text-grafito-suave">{g.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 lg:mt-10 flex flex-wrap gap-3">
            <Boton href="/recursos#garantia" variante="secundario">Términos de garantía</Boton>
            <Boton href="/proyectos" variante="secundario">Proyectos finalizados</Boton>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        trasBanda
        titulo="¿La pieza que tengo en mente se puede hacer?"
        texto="Compártanos el diseño. Analizamos su geometría y definimos la solución de postformado y uniones para materializarla con exactitud."
      />
    </>
  );
}
