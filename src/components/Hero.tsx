import Link from "next/link";
import { MEDIOS } from "@/data/medios";
import { whatsappUrl } from "@/lib/whatsapp";
import { Imagen } from "./Imagen";
import { Contenedor, btnPrimario } from "./ui";

const GARANTIAS = [
  { titulo: "Cotización en 48 horas", texto: "A través del distribuidor autorizado." },
  { titulo: "Equipo de instalación propio", texto: "Garantía y control de la instalación en obra." },
];

const BTN_CONTORNO =
  "inline-flex items-center justify-center min-h-[52px] px-7 rounded-full border border-blanco/40 text-blanco font-medium hover:border-blanco transition-colors";

export default function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-titulo"
        className="relative isolate overflow-hidden min-h-[80svh] flex items-end rounded-br-[4rem] sm:rounded-br-[6rem] bg-grafito"
      >
        <Imagen medio={MEDIOS.hero} llenar prioridad tono="oscuro" redondeo={false} sizes="100vw" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-grafito/90 via-grafito/60 to-transparent sm:bg-gradient-to-r sm:from-grafito/85 sm:via-grafito/55 sm:to-transparent"
        />
        <Contenedor className="relative w-full pt-32 pb-12 sm:pb-16 text-blanco">
          <h1
            id="hero-titulo"
            className="max-w-[48rem] text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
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
            <Link href="/cotizar" className={btnPrimario}>
              Cotizar mi proyecto
            </Link>
            <Link href="/contacto" className={BTN_CONTORNO}>
              Agendar asesoría
            </Link>
            <Link href="/proyectos" className={BTN_CONTORNO}>
              Ver proyectos
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-2 text-alba/85 underline underline-offset-4 decoration-alba/40 hover:text-blanco hover:decoration-blanco transition-colors font-medium"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </Contenedor>
      </section>

      <Contenedor>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 border-t border-niebla pt-8">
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
