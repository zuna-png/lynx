import type { Metadata } from "next";
import Localizador from "@/components/Localizador";
import FormularioDistribuidor from "@/components/FormularioDistribuidor";
import { Contenedor, Ejemplo, TituloSeccion } from "@/components/ui";
import { Boton } from "@/components/Boton";
import { DISTRIBUIDORES } from "@/data/distribuidores";

export const metadata: Metadata = {
  alternates: { canonical: "/distribuidores" },
  title: "Distribuidores",
  description:
    "Encuentre a su distribuidor autorizado LYNX o conviértase en uno. Cotización en 48 horas a través de nuestra red de distribuidores.",
};

// Del manual: pilar 5 (respeto y blindaje institucional al distribuidor).
const BENEFICIOS = [
  {
    titulo: "Canal 100% protegido",
    texto: "LYNX nunca cotiza ni contacta a su cliente por fuera. Cada solicitud que ingresa por nuestro sitio web se canaliza directamente con usted.",
  },
  {
    titulo: "Cotización en máximo 48 horas",
    texto: "Respuesta técnica y comercial ágil para respaldar su propuesta y fortalecer su cierre frente a otras opciones del mercado.",
  },
  {
    titulo: "Fechas de entrega definidas",
    texto: "Confirmación de programación en un máximo de 2 días hábiles y un único ejecutivo asignado para dar seguimiento puntual a cada pedido.",
  },
  {
    titulo: "Instalación certificada",
    texto: "Nuestros propios especialistas entregan la obra con acabado monolítico, respaldando la satisfacción de su cliente y el prestigio de su firma.",
  },
];

export default function Distribuidores() {
  return (
    <>
      <Contenedor className="inicio-pagina">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Encontrar un distribuidor
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg sm:text-xl text-grafito-suave">
              Atendemos cada proyecto a través de nuestra red de distribuidores autorizados. Ellos gestionan la cotización,
              facturación y seguimiento comercial; nuestro equipo ejecuta la fabricación e instalación en obra.
            </p>
          </div>
          <Localizador />
        </div>
      </Contenedor>

      {/* Lista completa */}
      <section aria-labelledby="red" className="seccion">
        <Contenedor>
          <div className="flex flex-wrap items-center gap-4">
            <TituloSeccion id="red">Red de distribuidores</TituloSeccion>
            {DISTRIBUIDORES.some((d) => d.ejemplo) && <Ejemplo />}
          </div>
          <ul className="tras-titulo border-t border-niebla">
            {DISTRIBUIDORES.map((d) => (
              <li key={d.id} className="grid gap-2 border-b border-niebla py-5 sm:grid-cols-[1fr_1.2fr_1fr] sm:gap-8">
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

      {/* Ya soy distribuidor */}
      <section aria-labelledby="ya-distribuidor" className="seccion">
        <Contenedor>
          <div className="grid gap-8 rounded-cove bg-bruma px-8 py-10 sm:px-14 sm:py-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 id="ya-distribuidor" className="text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
                ¿Ya es distribuidor LYNX?
              </h2>
              <p className="mt-4 text-lg text-grafito-suave max-w-[34rem]">
                Solicite la cotización técnica del proyecto de su cliente. Respuesta en 48 horas, directo con nuestro equipo comercial.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <Boton href="/cotizar/distribuidor" className="w-full sm:w-auto !whitespace-normal text-center">Solicitar cotización como distribuidor</Boton>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Sea distribuidor */}
      <section id="sea-distribuidor" aria-labelledby="sea-distribuidor-titulo" className="banda scroll-mt-24 bg-blanco">
        <Contenedor>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div>
              <TituloSeccion
                id="sea-distribuidor-titulo"
                intro="Si ya comercializa acabados arquitectónicos, cocinas, sanitarios o proyectos institucionales, sume a su portafolio superficie sólida postformada y termoformada de alta precisión."
              >
                Quiero ser distribuidor LYNX
              </TituloSeccion>
              <ul className="tras-titulo space-y-6">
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
