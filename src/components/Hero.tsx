import { MEDIOS } from "@/data/medios";
import { whatsappUrl } from "@/lib/whatsapp";
import { Imagen } from "./Imagen";
import { Boton } from "./Boton";
import { Contenedor } from "./ui";

const GARANTIAS = [
  { titulo: "Cotización en 48 horas", texto: "A través del distribuidor autorizado." },
  { titulo: "Equipo de instalación propio", texto: "Garantía y control de la instalación en obra." },
];

export default function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-titulo"
        className="relative isolate overflow-hidden min-h-[64svh] flex items-end rounded-br-[4rem] sm:rounded-br-[6rem] bg-grafito"
      >
        <Imagen medio={MEDIOS.hero} llenar prioridad tono="oscuro" redondeo={false} sizes="100vw" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-grafito/90 via-grafito/60 to-transparent sm:bg-gradient-to-r sm:from-grafito/85 sm:via-grafito/55 sm:to-transparent"
        />
        <Contenedor className="relative w-full pt-24 lg:pt-24 pb-10 sm:pb-12 text-blanco">
          <h1
            id="hero-titulo"
            className="max-w-[48rem] text-[clamp(2.5rem,5.2vw,4.75rem)] font-medium leading-[1] tracking-[-0.02em]"
          >
            Superficies perfectas. Diseño sin límites.
          </h1>
          <p className="mt-8 max-w-[38rem] text-lg sm:text-xl text-alba/85">
            LYNX es la superficie sólida acrílica transformada e instalada por nuestro propio equipo
            especializado. Convertimos el despiece en un producto monolítico con uniones invisibles y
            suaves al tacto, de nula porosidad gracias a su composición homogénea. Más de 150 diseños
            para interior y exterior. Ideal para proyectos hospitalarios, clínicas y laboratorios,
            hoteles, restaurantes y cafeterías, residenciales, corporativos y comerciales.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Boton href="/cotizar">Cotizar mi proyecto</Boton>
            <Boton href="/contacto" variante="oscuro-secundario">
              Agendar asesoría
            </Boton>
            <Boton href="/proyectos" variante="oscuro-secundario">
              Ver proyectos
            </Boton>
            <Boton href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variante="oscuro-texto">
              Contactar por WhatsApp
            </Boton>
          </div>
        </Contenedor>
      </section>

      <Contenedor>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 border-t border-niebla pt-8">
          {GARANTIAS.map((g) => (
            <li key={g.titulo}>
              <p className="font-display text-xl font-medium">{g.titulo}</p>
              <p className="mt-1 text-grafito-suave">{g.texto}</p>
            </li>
          ))}
        </ul>
      </Contenedor>
    </>
  );
}
