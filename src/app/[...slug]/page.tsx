import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PAGINAS } from "@/lib/paginas";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGINAS).map((ruta) => ({ slug: ruta.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = PAGINAS[(await params).slug.join("/")];
  return pagina ? { title: pagina.titulo, description: pagina.intro } : {};
}

export default async function PaginaProvisional({ params }: Props) {
  const pagina = PAGINAS[(await params).slug.join("/")];
  if (!pagina) notFound();

  return (
    <section className="mx-auto max-w-sitio px-6 lg:px-10 pt-16 sm:pt-24">
      <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
        {pagina.titulo}
      </h1>
      <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">{pagina.intro}</p>

      <div className="mt-14 max-w-[40rem] rounded-cove bg-blanco p-8 sm:p-10">
        <p className="font-display text-xl font-medium">Estamos preparando esta sección.</p>
        <p className="mt-2 text-grafito-suave">
          Mientras tanto, escríbanos y le damos la información directamente.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(`Hola LYNX, quiero información sobre: ${pagina.titulo}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[48px] px-6 rounded-full bg-quirofano text-blanco font-medium hover:bg-quirofano-oscuro transition-colors"
          >
            Escribir por WhatsApp
          </a>
          <Link
            href="/"
            className="inline-flex items-center min-h-[48px] px-6 rounded-full border border-grafito/25 font-medium hover:border-grafito transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
