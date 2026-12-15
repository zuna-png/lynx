import type { Metadata } from "next";
import Link from "next/link";
import FormularioCotizacionDistribuidor from "@/components/FormularioCotizacionDistribuidor";
import { Contenedor } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/cotizar/distribuidor" },
  title: "Cotización para distribuidores",
  description:
    "Solicitud de cotización técnica para distribuidores autorizados LYNX. Envíenos los datos y los planos del proyecto de su cliente; cotización en 48 horas.",
  robots: { index: false, follow: true },
};

const PUNTOS = [
  "Cotización técnica en 48 horas.",
  "Confirmación de programación en un máximo de 2 días hábiles.",
  "Un único ejecutivo asignado para dar seguimiento a cada pedido.",
];

export default function CotizarDistribuidor() {
  return (
    <Contenedor className="inicio-pagina">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr] [&>*]:min-w-0">
        <div>
          <h1 className="text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            Cotización para distribuidores LYNX
          </h1>
          <p className="mt-6 text-lg text-grafito-suave max-w-[32rem]">
            Envíenos los datos y los planos del proyecto de su cliente. Cotización técnica en 48 horas, directo con nuestro equipo comercial.
          </p>

          <ul className="mt-10 space-y-6">
            {PUNTOS.map((p) => (
              <li key={p} className="border-t-2 border-quirofano pt-4">{p}</li>
            ))}
          </ul>

          <p className="mt-10 text-[15px]">
            <Link href="/distribuidores#sea-distribuidor" className="font-medium text-quirofano underline underline-offset-2">
              ¿Aún no es distribuidor? Quiero ser distribuidor LYNX
            </Link>
          </p>
        </div>

        <FormularioCotizacionDistribuidor />
      </div>
    </Contenedor>
  );
}
