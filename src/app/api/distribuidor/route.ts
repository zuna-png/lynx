import { NextResponse } from "next/server";
import { TIPO_SOLICITUD, crearLeadBitrix, idDireccionComercial } from "@/lib/bitrix";
import { validarDistribuidor, type SolicitudDistribuidor } from "@/lib/distribuidor";

// Solicitudes para ser distribuidor: van a la Dirección Comercial, no a un distribuidor.
// TODO antes de producción: Cloudflare Turnstile + límite de envíos por IP.

export async function POST(req: Request) {
  let s: SolicitudDistribuidor;
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
    }
    // Solo texto y booleanos; cualquier otro tipo se trata como vacío.
    s = Object.fromEntries(
      Object.entries(body).map(([k, v]) => [k, typeof v === "string" || typeof v === "boolean" ? v : ""]),
    ) as unknown as SolicitudDistribuidor;
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }
  if (s.sitio) return NextResponse.json({ ok: true });

  const errores = validarDistribuidor(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX alta de distribuidor: ${s.empresa}, ${s.ciudad}, ${s.estado}`,
        NAME: s.nombre,
        COMPANY_TITLE: s.empresa,
        EMAIL: [{ VALUE: s.email, VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: s.telefono, VALUE_TYPE: "WORK" }],
        SOURCE_DESCRIPTION: TIPO_SOLICITUD.altaDistribuidor,
        ...(idDireccionComercial() ? { ASSIGNED_BY_ID: idDireccionComercial() } : {}),
        COMMENTS: [`Giro: ${s.giro}`, `Zona: ${s.ciudad}, ${s.estado}`, s.mensaje?.trim() && `Mensaje: ${s.mensaje.trim()}`]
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
