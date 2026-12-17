import { NextResponse } from "next/server";
import { exigirTurnstile, leerCuerpo, rechazar, sinServicio } from "../_util";
import { NECESIDADES, enrutar, validar, type SolicitudAsesoria } from "@/lib/asesoria";
import { TIPO_SOLICITUD, bloqueMensaje, crearLeadBitrix, idDireccionComercial, limpiarLinea as L } from "@/lib/bitrix";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Crea un prospecto en Bitrix24 con el distribuidor asignado (enrutado al distribuidor).
// TODO antes de producción: límite de envíos por IP.

export async function POST(req: Request) {
  const rechazo = rechazar(req);
  if (rechazo) return rechazo;
  const body = await leerCuerpo(req);
  if (body instanceof NextResponse) return body;
  const s = body as unknown as SolicitudAsesoria;

  // Bot: respondemos ok sin hacer nada.
  if (s.sitio) return NextResponse.json({ ok: true, atiende: "" });

  const errores = validar(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });
  const noPersona = await exigirTurnstile(req, body.turnstile);
  if (noPersona) return noPersona;
  const sinWebhook = sinServicio();
  if (sinWebhook) return sinWebhook;

  const { distribuidor, atiende, motivo } = enrutar(s);
  const app = aplicacionPorSlug(s.aplicacion)?.titulo ?? s.aplicacion;
  const necesidad = NECESIDADES[s.necesidad as keyof typeof NECESIDADES];
  const responsable = distribuidor?.bitrixUserId ?? idDireccionComercial();
  const comentarios = [
    "Tipo: Cliente final",
    `Necesita: ${L(necesidad)}`,
    `Atiende: ${L(atiende)} (${L(motivo)})`,
    `Perfil: ${L(s.perfil)}`,
    `Proyecto: ${L(app)}, ${L(s.estado)}`,
    L(s.etapa) && `Etapa: ${L(s.etapa)}`,
    L(s.m2) && `Superficie aprox.: ${L(s.m2)} m²`,
    bloqueMensaje(s.mensaje),
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX cliente: ${L(necesidad)}, ${L(app)}, ${L(s.estado)}`,
        NAME: L(s.nombre),
        COMPANY_TITLE: L(s.empresa),
        EMAIL: [{ VALUE: L(s.email), VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: L(s.telefono), VALUE_TYPE: "WORK" }],
        SOURCE_DESCRIPTION: TIPO_SOLICITUD.cliente,
        COMMENTS: comentarios,
        ...(responsable ? { ASSIGNED_BY_ID: responsable } : {}),
      },
      "asesoria",
    );
  } catch (err) {
    console.error("[asesoria]", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos registrar su solicitud. Intente de nuevo o escríbanos por WhatsApp." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true, atiende });
}
