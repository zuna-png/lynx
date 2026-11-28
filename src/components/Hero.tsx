import Link from "next/link";
import { TIEMPO_COTIZACION } from "@/lib/contacto";
import { CTA_ASESORIA } from "@/lib/navegacion";
import CortePieza from "./CortePieza";

const GARANTIAS = [
  { titulo: TIEMPO_COTIZACION, texto: "A través de su distribuidor autorizado." },
  { titulo: "Instaladores propios", texto: "Termoformamos en taller e instalamos en obra." },
  { titulo: "Canal protegido", texto: "Nunca cotizamos por fuera del distribuidor." },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-sitio px-6 lg:px-10 pt-12 sm:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
            Diseño sin límites. Superficies perfectas.
          </h1>
          <p className="mt-8 max-w-[34rem] text-lg sm:text-xl text-grafito-suave">
            Superficie sólida acrílica que termoformamos e instalamos con equipo propio. Piezas
            continuas, sin juntas donde se acumulen gérmenes, para hospitales, cocinas y espacios
            de alto tráfico.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={CTA_ASESORIA.href}
              className="inline-flex items-center min-h-[52px] px-7 rounded-full bg-quirofano text-blanco font-medium hover:bg-quirofano-oscuro transition-colors"
            >
              Agende asesoría en superficies sólidas
            </Link>
            <Link
              href="/proyectos"
              className="inline-flex items-center min-h-[52px] px-7 rounded-full border border-grafito/25 text-grafito font-medium hover:border-grafito transition-colors"
            >
              Ver proyectos
            </Link>
          </div>
        </div>

        <div className="rounded-cove bg-blanco p-6 sm:p-10">
          <CortePieza className="w-full h-auto" />
        </div>
      </div>

      <ul className="mt-16 sm:mt-24 grid gap-8 sm:grid-cols-3 border-t border-niebla pt-8">
        {GARANTIAS.map((g) => (
          <li key={g.titulo}>
            <p className="font-display text-xl font-medium">{g.titulo}</p>
            <p className="mt-1 text-grafito-suave">{g.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
