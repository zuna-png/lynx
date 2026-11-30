import type { Metadata } from "next";
import FormularioAsesoria from "@/components/FormularioAsesoria";
import { Contenedor } from "@/components/ui";
import { DIRECCION, EMAIL, TELEFONO, TELEFONO_LEGIBLE, TIEMPO_COTIZACION } from "@/lib/contacto";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Agende asesoría en superficies sólidas",
  description:
    "Cuéntenos de su proyecto y lo canalizamos con su distribuidor autorizado LYNX. Cotización en 48 horas o menos.",
};

const PASOS = [
  "Nos cuenta de su proyecto en este formulario.",
  "Su distribuidor autorizado lo contacta y revisa planos con nuestro equipo técnico.",
  "Recibe la cotización del distribuidor en 48 horas o menos.",
];

export default function Contacto() {
  return (
    <Contenedor className="pt-16 sm:pt-24">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            Agende asesoría en superficies sólidas
          </h1>
          <p className="mt-6 text-lg text-grafito-suave max-w-[32rem]">
            {TIEMPO_COTIZACION}, siempre a través de su distribuidor autorizado.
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
        </div>

        <FormularioAsesoria />
      </div>
    </Contenedor>
  );
}
