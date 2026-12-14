import type { Metadata } from "next";
import Link from "next/link";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion, btnSecundario } from "@/components/ui";
import { Imagen } from "@/components/Imagen";
import { medioPendiente } from "@/data/medios";
import { CIFRAS } from "@/data/taller";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "LYNX es un atelier de superficie sólida acrílica en Guadalajara: diseño sin límites, taller propio de termoformado y postformado e instalación certificada.",
};

// Los cinco pilares competitivos del manual de marca.
const PILARES = [
  { titulo: "Sanidad absoluta", texto: "Superficies no porosas e inmunes a bacterias, hongos, humedad y olores." },
  { titulo: "Termoformado sin límites", texto: "Curvamos, moldeamos y unimos el material para lograr piezas monolíticas." },
  { titulo: "Durabilidad y reparación", texto: "Más resistente que la piedra natural y reparable en sitio sin dejar huella." },
  { titulo: "Oficio artesanal", texto: "Taller especializado e instaladores propios: cero defectos en obra." },
  { titulo: "Respeto al distribuidor", texto: "Cada proyecto se atiende a través de un distribuidor autorizado. Cotización en 48 horas." },
];

export default function Nosotros() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Un atelier de superficie sólida
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg sm:text-xl text-grafito-suave">
              Desde Guadalajara, transformamos superficie sólida acrílica en piezas que la piedra no puede ser:
              curvas, continuas y perfectamente higiénicas.
            </p>
          </div>
          <Imagen medio={medioPendiente("equipo de LYNX en el taller")} proporcion="4/3" />
        </div>
      </Contenedor>

      {/* Historia */}
      <section aria-labelledby="historia" className="mt-28">
        <Contenedor>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <TituloSeccion id="historia">Nuestra historia</TituloSeccion>
              <Ejemplo className="mt-4" />
            </div>
            <div className="space-y-5 text-lg text-grafito-suave max-w-[42rem]">
              <p>
                LYNX nació hace más de 20 años para resolver lo que otros materiales no podían: cubiertas sin juntas
                para hospitales y laboratorios, donde cada unión es un riesgo sanitario.
              </p>
              <p>
                Con los años, el mismo oficio llevó la superficie sólida a cocinas de lujo, recepciones corporativas,
                hoteles y universidades. Hoy trabajamos con las marcas líderes del mundo y con una red de
                distribuidores autorizados en el país.
              </p>
              <p>
                Lo que no ha cambiado es la forma de trabajar: cada pieza se fabrica en nuestro taller y la instala
                nuestro equipo.
              </p>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Cifras */}
      <section aria-label="LYNX en números" className="mt-24">
        <Contenedor>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 border-t border-niebla pt-10">
            {CIFRAS.items.map((c) => (
              <li key={c.etiqueta}>
                <p className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold tracking-[-0.02em] text-quirofano tabular-nums">{c.valor}</p>
                <p className="mt-1 text-grafito-suave">{c.etiqueta}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Pilares */}
      <section aria-labelledby="pilares" className="mt-28 bg-blanco py-24">
        <Contenedor>
          <TituloSeccion id="pilares" intro="Lo que nos distingue y lo que le prometemos a cada arquitecto y distribuidor.">
            Cinco compromisos
          </TituloSeccion>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PILARES.map((p) => (
              <li key={p.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-xl font-medium">{p.titulo}</h3>
                <p className="mt-2 text-grafito-suave">{p.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/taller" className={btnSecundario}>Conocer el taller</Link>
            <Link href="/distribuidores" className={btnSecundario}>Ver distribuidores</Link>
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        principal="cotizar"
        titulo="Trabajemos en su próximo proyecto"
        texto="Cuéntenos qué necesita y lo canalizamos con su distribuidor autorizado."
      />
    </>
  );
}
