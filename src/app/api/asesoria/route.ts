import { NextResponse } from "next/server";
import { enrutar, validar, type SolicitudAsesoria } from "@/lib/asesoria";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Crea un prospecto en Bitrix24 con el distribuidor asignado.
// Sin B24_WEBHOOK_URL (desarrollo) no envía nada: registra en consola y
// responde como si se hubiera enviado, para poder probar el flujo completo.
//
// TODO antes de producción: Cloudflare Turnstile + límite de envíos por IP.

async function crearLead(s: SolicitudAsesoria, atiende: string, motivo: string, bitrixUserId?: number) {
  const base = process.env.B24_WEBHOOK_URL;
  const app = aplicacionPorSlug(s.aplicacion)?.titulo ?? s.aplicacion;

  const comentarios = [
    `Atiende: ${atiende} (${motivo})`,
    `Perfil: ${s.perfil}`,
    `Proyecto: ${app}, ${s.estado}`,
    s.etapa && `Etapa: ${s.etapa}`,
    s.m2 && `Superficie aprox.: ${s.m2} m²`,
    s.mensaje && `Mensaje: ${s.mensaje}`,
  ]
    .filter(Boolean)
    .join("\n");

  const fields = {
    TITLE: `Web LYNX: ${app}, ${s.estado}`,
    NAME: s.nombre,
    COMPANY_TITLE: s.empresa,
    EMAIL: [{ VALUE: s.email, VALUE_TYPE: "WORK" }],
    PHONE: [{ VALUE: s.telefono, VALUE_TYPE: "WORK" }],
    SOURCE_ID: "WEB",
    SOURCE_DESCRIPTION: "lynxsurfaces.com, formulario de asesoría",
    COMMENTS: comentarios,
    ...(bitrixUserId ? { ASSIGNED_BY_ID: bitrixUserId } : {}),
  };

  if (!base) {
    console.info("[asesoria] B24_WEBHOOK_URL no configurado; lead NO enviado:", fields);
    return;
  }

  const res = await fetch(base.replace(/\/?$/, "/") + "crm.lead.add.json", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields, params: { REGISTER_SONET_EVENT: "Y" } }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string; error_description?: string };
  if (!res.ok || json.error) throw new Error(`crm.lead.add: ${json.error ?? res.status} ${json.error_description ?? ""}`);
}

export async function POST(req: Request) {
  let s: SolicitudAsesoria;
  try {
    s = (await req.json()) as SolicitudAsesoria;
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  // Bot: respondemos ok sin hacer nada.
  if (s.sitio) return NextResponse.json({ ok: true, atiende: "" });

  const errores = validar(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });

  const { distribuidor, atiende, motivo } = enrutar(s);
  try {
    await crearLead(s, atiende, motivo, distribuidor?.bitrixUserId);
  } catch (err) {
    console.error("[asesoria]", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos registrar su solicitud. Intente de nuevo o escríbanos por WhatsApp." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true, atiende });
}
