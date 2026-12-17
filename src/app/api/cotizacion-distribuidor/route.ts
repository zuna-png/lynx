import { NextResponse } from "next/server";
import { exigirTurnstile, leerCuerpo, rechazar, sinServicio } from "../_util";
import { TIPO_SOLICITUD, bloqueMensaje, crearLeadBitrix, idDireccionComercial, limpiarLinea as L } from "@/lib/bitrix";
import { OTRO_DISTRIBUIDOR, validarCotizacionDistribuidor, type SolicitudCotizacionDistribuidor } from "@/lib/cotizacion-distribuidor";
import { DISTRIBUIDORES } from "@/data/distribuidores";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Cotización de proyecto pedida por un distribuidor: siempre a la Dirección Comercial,
// nunca se reasigna a otro distribuidor.
// TODO antes de producción: límite de envíos por IP.

export async function POST(req: Request) {
  const rechazo = rechazar(req);
  if (rechazo) return rechazo;
  const body = await leerCuerpo(req);
  if (body instanceof NextResponse) return body;
  const s = body as unknown as SolicitudCotizacionDistribuidor;
  if (s.sitio) return NextResponse.json({ ok: true });

  const errores = validarCotizacionDistribuidor(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });
  const noPersona = await exigirTurnstile(req, body.turnstile);
  if (noPersona) return noPersona;
  const sinWebhook = sinServicio();
  if (sinWebhook) return sinWebhook;

  const d = DISTRIBUIDORES.find((x) => x.id === s.distribuidorId);
  const empresa = L(d ? d.nombre : s.empresa);
  // Sin verificación de identidad: "otro" o un id fuera de la lista del servidor se marca en Bitrix.
  const noVerificado = !d;
  const app = aplicacionPorSlug(s.aplicacion)?.titulo ?? s.aplicacion;
  const responsable = idDireccionComercial();
  const comentarios = [
    "Tipo: Distribuidor (cotización de proyecto)",
    noVerificado && "Distribuidor NO verificado",
    `Distribuidor: ${empresa}${d?.ejemplo && s.distribuidorId !== OTRO_DISTRIBUIDOR ? " [ejemplo]" : ""}`,
    `Ejecutivo: ${L(s.ejecutivo)}`,
    `Proyecto: ${L(s.proyecto)}`,
    L(s.clienteFinal) && `Cliente final: ${L(s.clienteFinal)}`,
    `Sector: ${L(app)}`,
    `Zona: ${L(s.ciudad)}, ${L(s.estado)}`,
    L(s.m2) && `Superficie aprox.: ${L(s.m2)} m²`,
    L(s.fechaRequerida) && `Fecha requerida: ${L(s.fechaRequerida)}`,
    L(s.ligaPlanos) && `Planos: ${L(s.ligaPlanos)}`,
    bloqueMensaje(s.mensaje),
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX distribuidor${noVerificado ? " (Distribuidor NO verificado)" : ""}: ${L(s.proyecto)}, ${L(s.ciudad)}, ${L(s.estado)}`,
        NAME: L(s.ejecutivo),
        COMPANY_TITLE: empresa,
        EMAIL: [{ VALUE: L(s.email), VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: L(s.telefono), VALUE_TYPE: "WORK" }],
        SOURCE_DESCRIPTION: TIPO_SOLICITUD.distribuidor,
        COMMENTS: comentarios,
        ...(responsable ? { ASSIGNED_BY_ID: responsable } : {}),
      },
      "cotizacion-distribuidor",
    );
  } catch (err) {
    console.error("[cotizacion-distribuidor]", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos registrar su solicitud. Intente de nuevo o escríbanos por WhatsApp." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
