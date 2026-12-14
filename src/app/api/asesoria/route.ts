import { NextResponse } from "next/server";
import { NECESIDADES, enrutar, validar, type SolicitudAsesoria } from "@/lib/asesoria";
import { TIPO_SOLICITUD, crearLeadBitrix, idDireccionComercial } from "@/lib/bitrix";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Crea un prospecto en Bitrix24 con el distribuidor asignado (enrutado al distribuidor).
// TODO antes de producción: Cloudflare Turnstile + límite de envíos por IP.

export async function POST(req: Request) {
  let s: SolicitudAsesoria;
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
    }
    // Solo texto y booleanos; cualquier otro tipo se trata como vacío.
    s = Object.fromEntries(
      Object.entries(body).map(([k, v]) => [k, typeof v === "string" || typeof v === "boolean" ? v : ""]),
    ) as unknown as SolicitudAsesoria;
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  // Bot: respondemos ok sin hacer nada.
  if (s.sitio) return NextResponse.json({ ok: true, atiende: "" });

  const errores = validar(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });

  const { distribuidor, atiende, motivo } = enrutar(s);
  const app = aplicacionPorSlug(s.aplicacion)?.titulo ?? s.aplicacion;
  const necesidad = NECESIDADES[s.necesidad as keyof typeof NECESIDADES];
  const responsable = distribuidor?.bitrixUserId ?? idDireccionComercial();
  const comentarios = [
    "Tipo: Cliente final",
    `Necesita: ${necesidad}`,
    `Atiende: ${atiende} (${motivo})`,
    `Perfil: ${s.perfil}`,
    `Proyecto: ${app}, ${s.estado}`,
    s.etapa?.trim() && `Etapa: ${s.etapa.trim()}`,
    s.m2?.trim() && `Superficie aprox.: ${s.m2.trim()} m²`,
    s.mensaje?.trim() && `Mensaje: ${s.mensaje.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX cliente: ${necesidad}, ${app}, ${s.estado}`,
        NAME: s.nombre,
        COMPANY_TITLE: s.empresa,
        EMAIL: [{ VALUE: s.email, VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: s.telefono, VALUE_TYPE: "WORK" }],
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
