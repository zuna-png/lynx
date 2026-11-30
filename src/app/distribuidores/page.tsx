import type { Metadata } from "next";
import Localizador from "@/components/Localizador";
import FormularioDistribuidor from "@/components/FormularioDistribuidor";
import { Contenedor, Ejemplo, TituloSeccion } from "@/components/ui";
import { DISTRIBUIDORES } from "@/data/distribuidores";

export const metadata: Metadata = {
  title: "Distribuidores",
  description:
    "Encuentre a su distribuidor autorizado LYNX o conviértase en uno. Canal 100% protegido: LYNX nunca cotiza por fuera del distribuidor.",
};

// Del manual: pilar 5 (respeto y blindaje institucional al distribuidor).
const BENEFICIOS = [
  {
    titulo: "Canal 100% protegido",
    texto: "LYNX nunca cotiza ni contacta a su cliente por fuera de usted. Cada solicitud que llega por la web se le asigna.",
  },
  {
    titulo: "Cotización en 48 horas o menos",
    texto: "Respuesta técnica y de precio rápida para que usted cierre antes que la competencia.",
  },
  {
    titulo: "Fechas reales",
    texto: "Confirmación de fecha de entrega en máximo 2 días hábiles, y un solo contacto para dar seguimiento.",
  },
  {
    titulo: "Instalación certificada",
    texto: "Nuestros instaladores entregan la obra con acabado monolítico. Su cliente queda satisfecho y usted también.",
  },
];

export default function Distribuidores() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Encuentre a su distribuidor
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg sm:text-xl text-grafito-suave">
              Atendemos cada proyecto a través de un distribuidor autorizado. Él cotiza, factura y da seguimiento;
              nosotros fabricamos e instalamos.
            </p>
          </div>
          <Localizador />
        </div>
      </Contenedor>

      {/* Lista completa */}
      <section aria-labelledby="red" className="mt-28">
        <Contenedor>
          <div className="flex flex-wrap items-center gap-4">
            <TituloSeccion id="red">Red de distribuidores</TituloSeccion>
            {DISTRIBUIDORES.some((d) => d.ejemplo) && <Ejemplo />}
          </div>
          <ul className="mt-10 border-t border-niebla">
            {DISTRIBUIDORES.map((d) => (
              <li key={d.id} className="grid gap-2 border-b border-niebla py-7 sm:grid-cols-[1fr_1.2fr_1fr] sm:gap-8">
                <div>
                  <h3 className="font-display text-2xl font-medium">{d.nombre}</h3>
                  <p className="text-grafito-suave">{d.ciudad}</p>
                </div>
                <p className="text-grafito-suave">{d.estados.join(", ")}</p>
                <p className="text-[15px] sm:text-right">
                  {d.telefono}
                  <br />
                  <span className="text-grafito-suave break-all">{d.email}</span>
                </p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Sea distribuidor */}
      <section id="sea-distribuidor" aria-labelledby="sea-distribuidor-titulo" className="mt-28 scroll-mt-24 bg-blanco py-24">
        <Contenedor>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <TituloSeccion
                id="sea-distribuidor-titulo"
                intro="Si vende acabados, cocinas, baños o proyectos institucionales, sume la superficie sólida termoformada a su oferta."
              >
                Sea distribuidor LYNX
              </TituloSeccion>
              <ul className="mt-10 space-y-8">
                {BENEFICIOS.map((b) => (
                  <li key={b.titulo} className="border-t-2 border-quirofano pt-4">
                    <h3 className="font-display text-xl font-medium">{b.titulo}</h3>
                    <p className="mt-1 text-grafito-suave">{b.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
            <FormularioDistribuidor />
          </div>
        </Contenedor>
      </section>
    </>
  );
}
