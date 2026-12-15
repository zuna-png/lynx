import type { Metadata } from "next";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion } from "@/components/ui";
import { FilaMarcas } from "@/components/FilaMarcas";
import ExploradorColor from "@/components/ExploradorColor";
import { CONTRACT, CUSTOM, MARCAS } from "@/data/materiales";

export const metadata: Metadata = {
  alternates: { canonical: "/materiales" },
  title: "Colores y marcas",
  description:
    "Línea Contract con colores siempre en existencia y línea Custom con más de 150 diseños para interior y exterior. Corian, HI-MACS, Krion, Gibraltar y Formica.",
};

export default function Materiales() {
  return (
    <>
      <Contenedor className="inicio-pagina">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Colores y marcas
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Dos líneas según el tipo de proyecto, y las marcas líderes de superficie sólida.
        </p>
      </Contenedor>

      <section aria-labelledby="contract" className="seccion">
        <Contenedor>
          <div className="flex flex-wrap items-center gap-4">
            <TituloSeccion id="contract" intro={CONTRACT.resumen}>{CONTRACT.titulo}</TituloSeccion>
          </div>
          {CONTRACT.ejemplo && <Ejemplo className="mt-6" />}
          <ul className="tras-titulo grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
            {CONTRACT.colores.map((c) => (
              <li key={c.nombre}>
                <span className="block aspect-[4/3] sm:aspect-[3/4] rounded-[1.25rem] ring-1 ring-grafito/10" style={{ background: c.hex }} />
                <p className="mt-3 font-medium">{c.nombre}</p>
                <p className="text-[15px] text-grafito-suave">En existencia</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <section aria-labelledby="custom" className="seccion">
        <Contenedor>
          <TituloSeccion id="custom" intro={CUSTOM.resumen}>{CUSTOM.titulo}</TituloSeccion>
          <div className="tras-titulo">
            <ExploradorColor />
          </div>
          <p className="mt-6 text-grafito-suave max-w-[40rem]">
            El catálogo completo depende de la marca. Su distribuidor le entrega muestras físicas de los colores que
            esté considerando.
          </p>
        </Contenedor>
      </section>

      <section id="marcas" aria-labelledby="marcas-titulo" className="seccion scroll-mt-24">
        <Contenedor>
          <TituloSeccion id="marcas-titulo">Marcas con las que trabajamos</TituloSeccion>
          <FilaMarcas marcas={MARCAS} className="tras-titulo" />
          <ul className="mt-8 border-t border-niebla">
            {MARCAS.map((m) => (
              <li key={m.nombre} className="grid gap-2 sm:grid-cols-[16rem_1fr] sm:gap-8 border-b border-niebla py-5">
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.015em]">{m.nombre}</h3>
                <p className="text-grafito-suave max-w-xl sm:pt-1.5">{m.texto}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿No sabe qué color o marca elegir?"
        texto="Le recomendamos según la aplicación, el presupuesto y los tiempos de su obra."
      />
    </>
  );
}
