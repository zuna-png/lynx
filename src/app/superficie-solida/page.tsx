import type { Metadata } from "next";
import CortePieza from "@/components/CortePieza";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion } from "@/components/ui";
import { Boton } from "@/components/Boton";
import { Imagen } from "@/components/Imagen";
import { DATOS_TECNICOS } from "@/data/materiales";
import { MEDIOS } from "@/data/medios";

export const metadata: Metadata = {
  title: "Qué es la superficie sólida",
  description:
    "Superficie sólida acrílica: no porosa, termoformable, con juntas invisibles y reparable en sitio. Comparación con piedra natural y cuarzo.",
};

// Comparación honesta: incluye donde la superficie sólida NO gana (calor directo).
const COMPARACION: { criterio: string; solida: string; piedra: string; cuarzo: string }[] = [
  { criterio: "Porosidad", solida: "No porosa", piedra: "Porosa, requiere sellado", cuarzo: "Muy baja" },
  { criterio: "Juntas", solida: "Invisibles", piedra: "Visibles", cuarzo: "Visibles" },
  { criterio: "Formas curvas", solida: "Sí, termoformada", piedra: "No", cuarzo: "No" },
  { criterio: "Lavabo integrado sin junta", solida: "Sí", piedra: "No", cuarzo: "No" },
  { criterio: "Reparación en sitio", solida: "Lijado y pulido", piedra: "Difícil", cuarzo: "Limitada" },
  { criterio: "Calor directo", solida: "Usar protector", piedra: "Alta resistencia", cuarzo: "Usar protector" },
];

const RAZONES = [
  {
    titulo: "Higiene total",
    texto: "Al no tener poros ni juntas, no hay dónde se acumulen bacterias, hongos, humedad u olores. Por eso es el material de las áreas clínicas.",
  },
  {
    titulo: "Libertad de forma",
    texto: "Con calor, el material se moldea sobre matrices a medida (termoformado). Con uniones de adhesivo especializado, se arma y se le da forma (postformado). En ambos casos conserva su resistencia.",
  },
  {
    titulo: "Continuidad",
    texto: "Las piezas se unen con un adhesivo del mismo material y se pulen. El resultado se lee como una sola pieza, sin importar su tamaño.",
  },
  {
    titulo: "Vida larga",
    texto: "El color atraviesa todo el espesor. Rayones y golpes se lijan y pulen sin cambiar la pieza: es reparable en el 99 % de los casos.",
  },
];

export default function SuperficieSolida() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              ¿Qué es la superficie sólida?
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg sm:text-xl text-grafito-suave">
              Es el material que resulta de una mezcla homogénea de resina acrílica y cargas minerales. Por su nula
              porosidad es higiénica y de fácil mantenimiento. Se trabaja con herramienta similar a la de carpintería
              y se moldea con calor.
            </p>
          </div>
          <div className="rounded-cove bg-blanco p-6 sm:p-10">
            <CortePieza className="w-full h-auto" />
          </div>
        </div>
      </Contenedor>

      <section aria-labelledby="razones" className="mt-28">
        <Contenedor>
          <TituloSeccion id="razones">Por qué lo eligen arquitectos y hospitales</TituloSeccion>
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {RAZONES.map((r) => (
              <li key={r.titulo} className="border-t-2 border-quirofano pt-5 max-w-xl">
                <h3 className="font-display text-2xl font-medium">{r.titulo}</h3>
                <p className="mt-3 text-grafito-suave">{r.texto}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <section aria-labelledby="macros" className="mt-28 bg-grafito py-24 text-alba">
        <Contenedor>
          <div className="max-w-3xl">
            <h2 id="macros" className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
              Uniones que desaparecen
            </h2>
            <p className="mt-4 text-lg text-alba/75 max-w-[40rem]">
              Tres detalles que solo logra una superficie sólida trabajada en taller.
            </p>
          </div>
          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            {MEDIOS.macros.map((m) => (
              <li key={m.titulo}>
                <Imagen medio={m} proporcion="1/1" tono="oscuro" sizes="(min-width: 640px) 33vw, 100vw" />
                <p className="mt-4 font-display text-xl">{m.titulo}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <section aria-labelledby="comparacion" className="mt-28">
        <Contenedor>
          <TituloSeccion id="comparacion" intro="Cada material tiene su lugar. Así se comparan en lo que importa para una cubierta.">
            Superficie sólida, piedra natural y cuarzo
          </TituloSeccion>
          <div className="mt-10 overflow-x-auto rounded-[1.25rem] bg-blanco">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-niebla">
                  <th scope="col" className="p-5 font-medium text-grafito-suave w-1/4">Criterio</th>
                  <th scope="col" className="p-5 font-display text-lg font-medium text-quirofano bg-bruma/50">Superficie sólida</th>
                  <th scope="col" className="p-5 font-display text-lg font-medium">Piedra natural</th>
                  <th scope="col" className="p-5 font-display text-lg font-medium">Cuarzo</th>
                </tr>
              </thead>
              <tbody>
                {COMPARACION.map((f) => (
                  <tr key={f.criterio} className="border-b border-niebla last:border-b-0">
                    <th scope="row" className="p-5 font-medium">{f.criterio}</th>
                    <td className="p-5 bg-bruma/50 font-medium">{f.solida}</td>
                    <td className="p-5 text-grafito-suave">{f.piedra}</td>
                    <td className="p-5 text-grafito-suave">{f.cuarzo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Contenedor>
      </section>

      <section aria-labelledby="datos" className="mt-28">
        <Contenedor>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <TituloSeccion id="datos" intro="Valores típicos de la categoría. Cada marca y color tiene su ficha técnica.">
                Datos técnicos
              </TituloSeccion>
              <Ejemplo className="mt-6" />
            </div>
            <dl className="border-t border-niebla">
              {DATOS_TECNICOS.map((d) => (
                <div key={d.propiedad} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-6 border-b border-niebla py-5">
                  <dt className="text-grafito-suave">{d.propiedad}</dt>
                  <dd className="font-medium tabular-nums">{d.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Boton href="/materiales" variante="secundario" className="mt-12">Ver colores y marcas</Boton>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿Es el material correcto para su proyecto?"
        texto="Le ayudamos a decidirlo con sus planos en la mano. Sin compromiso."
      />
    </>
  );
}
