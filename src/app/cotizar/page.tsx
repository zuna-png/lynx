import type { Metadata } from "next";
import Link from "next/link";
import FormularioAsesoria from "@/components/FormularioAsesoria";
import { Contenedor } from "@/components/ui";
import { DIRECCION, EMAIL, TELEFONO, TELEFONO_LEGIBLE } from "@/lib/contacto";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  alternates: { canonical: "/cotizar" },
  title: "Cotizar mi proyecto",
  description:
    "Solicite la cotización de su proyecto en superficie sólida. Su distribuidor autorizado LYNX se la entrega en 48 horas y nuestro equipo fabrica e instala.",
};

const PASOS = [
  "Nos cuenta de su proyecto en este formulario.",
  "Su distribuidor autorizado lo contacta y revisa los planos con nuestro equipo técnico.",
  "Recibe la cotización de su distribuidor en 48 horas.",
];

export default function Cotizar() {
  return (
    <Contenedor className="inicio-pagina">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h1 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            Cotizar mi proyecto
          </h1>
          <p className="mt-6 text-lg text-grafito-suave max-w-[32rem]">
            Su distribuidor autorizado le entrega la cotización en 48 horas. Nuestro equipo fabrica e instala.
          </p>

          <ol className="mt-10 border-t border-niebla">
            {PASOS.map((p, i) => (
              <li key={p} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-niebla py-5">
                <span className="font-display text-xl font-medium text-quirofano tabular-nums">{i + 1}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-2 text-[15px] text-grafito-suave">
            <p>¿Prefiere hablar directamente?</p>
            <p>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-medium text-quirofano underline underline-offset-2">
                Escríbanos por WhatsApp
              </a>
            </p>
            <p><a href={`tel:${TELEFONO}`} className="hover:text-grafito">{TELEFONO_LEGIBLE}</a></p>
            <p><a href={`mailto:${EMAIL}`} className="hover:text-grafito">{EMAIL}</a></p>
            <address className="not-italic pt-2">{DIRECCION.join(", ")}</address>
          </div>

          <div className="mt-8 space-y-2 text-[15px] text-grafito-suave">
            <p>¿Es distribuidor LYNX?</p>
            <p>
              <Link href="/cotizar/distribuidor" className="font-medium text-quirofano underline underline-offset-2">
                Solicitar cotización como distribuidor
              </Link>
            </p>
          </div>
        </div>

        <FormularioAsesoria necesidadInicial="cotizacion" />
      </div>
    </Contenedor>
  );
}
