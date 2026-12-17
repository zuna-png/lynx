import { NextResponse } from "next/server";
import { exigirTurnstile, leerCuerpo, rechazar, sinServicio } from "../_util";
import { TIPO_SOLICITUD, bloqueMensaje, crearLeadBitrix, idDireccionComercial, limpiarLinea as L } from "@/lib/bitrix";
import { validarDistribuidor, type SolicitudDistribuidor } from "@/lib/distribuidor";

// Solicitudes para ser distribuidor: van a la Dirección Comercial, no a un distribuidor.
// TODO antes de producción: límite de envíos por IP.

export async function POST(req: Request) {
  const rechazo = rechazar(req);
  if (rechazo) return rechazo;
  const body = await leerCuerpo(req);
  if (body instanceof NextResponse) return body;
  const s = body as unknown as SolicitudDistribuidor;
  if (s.sitio) return NextResponse.json({ ok: true });

  const errores = validarDistribuidor(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });
  const noPersona = await exigirTurnstile(req, body.turnstile);
  if (noPersona) return noPersona;
  const sinWebhook = sinServicio();
  if (sinWebhook) return sinWebhook;

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX alta de distribuidor: ${L(s.empresa)}, ${L(s.ciudad)}, ${L(s.estado)}`,
        NAME: L(s.nombre),
        COMPANY_TITLE: L(s.empresa),
        EMAIL: [{ VALUE: L(s.email), VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: L(s.telefono), VALUE_TYPE: "WORK" }],
        SOURCE_DESCRIPTION: TIPO_SOLICITUD.altaDistribuidor,
        ...(idDireccionComercial() ? { ASSIGNED_BY_ID: idDireccionComercial() } : {}),
        COMMENTS: [`Giro: ${L(s.giro)}`, `Zona: ${L(s.ciudad)}, ${L(s.estado)}`, bloqueMensaje(s.mensaje)]
          .filter(Boolean)
          .join("\n"),
      },
      "distribuidor",
    );
  } catch (err) {
    console.error("[distribuidor]", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos registrar su solicitud. Intente de nuevo o escríbanos por WhatsApp." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
