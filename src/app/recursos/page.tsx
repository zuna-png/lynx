import type { Metadata } from "next";
import { Contenedor, CtaCierre, Ejemplo, TituloSeccion } from "@/components/ui";
import { DESCARGAS, FAQ, GARANTIA, MANTENIMIENTO } from "@/data/recursos";

export const metadata: Metadata = {
  title: "Recursos técnicos",
  description:
    "Fichas técnicas, guía de mantenimiento, garantía y preguntas frecuentes sobre superficie sólida acrílica.",
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.p,
    acceptedAnswer: { "@type": "Answer", text: f.r },
  })),
};

const SECCIONES = [
  { href: "#descargas", label: "Descargas" },
  { href: "#mantenimiento", label: "Mantenimiento" },
  { href: "#garantia", label: "Garantía" },
  { href: "#preguntas", label: "Preguntas frecuentes" },
];

export default function Recursos() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />

      <Contenedor className="pt-16 sm:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Recursos técnicos
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Lo que necesita para especificar, cuidar y garantizar una superficie sólida.
        </p>
        <nav aria-label="En esta página" className="mt-10 flex flex-wrap gap-2">
          {SECCIONES.map((s) => (
            <a key={s.href} href={s.href} className="min-h-[44px] inline-flex items-center px-5 rounded-full border border-niebla text-[15px] font-medium hover:border-grafito">
              {s.label}
            </a>
          ))}
        </nav>
      </Contenedor>

      {/* Descargas */}
      <section id="descargas" aria-labelledby="descargas-titulo" className="mt-24 scroll-mt-24">
        <Contenedor>
          <div className="flex flex-wrap items-center gap-4">
            <TituloSeccion id="descargas-titulo">Descargas</TituloSeccion>
            {DESCARGAS.some((d) => d.ejemplo) && <Ejemplo />}
          </div>
          <ul className="mt-10 border-t border-niebla">
            {DESCARGAS.map((d) => (
              <li key={d.titulo} className="flex flex-wrap items-center justify-between gap-4 border-b border-niebla py-5">
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium">{d.titulo}</p>
                  <p className="text-[15px] text-grafito-suave">{d.tipo}</p>
                </div>
                {d.archivo ? (
                  <a href={d.archivo} download className="min-h-[44px] inline-flex items-center px-5 rounded-full bg-quirofano text-blanco text-[15px] font-medium hover:bg-quirofano-oscuro">
                    Descargar {d.tipo}
                  </a>
                ) : (
                  <span className="min-h-[44px] inline-flex items-center px-5 rounded-full border border-dashed border-niebla text-[15px] text-grafito-suave">
                    Archivo pendiente
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Mantenimiento */}
      <section id="mantenimiento" aria-labelledby="mantenimiento-titulo" className="mt-24 scroll-mt-24">
        <Contenedor>
          <TituloSeccion id="mantenimiento-titulo" intro="Una superficie sólida bien cuidada se ve como nueva durante años.">
            Mantenimiento y limpieza
          </TituloSeccion>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {MANTENIMIENTO.map((m) => (
              <li key={m.titulo} className="border-t-2 border-quirofano pt-5">
                <h3 className="font-display text-xl font-medium">{m.titulo}</h3>
                <p className="mt-2 text-grafito-suave">{m.texto}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Garantía */}
      <section id="garantia" aria-labelledby="garantia-titulo" className="mt-24 scroll-mt-24">
        <Contenedor>
          <div className="rounded-cove bg-blanco p-8 sm:p-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 id="garantia-titulo" className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
                Garantía
              </h2>
              {GARANTIA.ejemplo && <Ejemplo className="mt-4" />}
              <p className="mt-4 text-lg text-grafito-suave">{GARANTIA.resumen}</p>
            </div>
            <ul className="border-t border-niebla self-start">
              {GARANTIA.puntos.map((p) => (
                <li key={p} className="border-b border-niebla py-4">{p}</li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>

      {/* FAQ */}
      <section id="preguntas" aria-labelledby="preguntas-titulo" className="mt-24 scroll-mt-24">
        <Contenedor>
          <TituloSeccion id="preguntas-titulo">Preguntas frecuentes</TituloSeccion>
          <div className="mt-10 border-t border-niebla max-w-4xl">
            {FAQ.map((f) => (
              <details key={f.p} className="group border-b border-niebla">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg sm:text-xl font-medium [&::-webkit-details-marker]:hidden">
                  {f.p}
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-quirofano transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden>
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="pb-6 pr-12 text-grafito-suave max-w-[44rem]">{f.r}</p>
              </details>
            ))}
          </div>
        </Contenedor>
      </section>

      <CtaCierre
        titulo="¿No encontró lo que buscaba?"
        texto="Nuestro equipo técnico le responde dudas de especificación, instalación o mantenimiento."
      />
    </>
  );
}
