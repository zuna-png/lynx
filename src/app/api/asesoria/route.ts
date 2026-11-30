import { NextResponse } from "next/server";
import { enrutar, validar, type SolicitudAsesoria } from "@/lib/asesoria";
import { crearLeadBitrix } from "@/lib/bitrix";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Crea un prospecto en Bitrix24 con el distribuidor asignado (canal protegido).
// TODO antes de producción: Cloudflare Turnstile + límite de envíos por IP.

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

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX: ${app}, ${s.estado}`,
        NAME: s.nombre,
        COMPANY_TITLE: s.empresa,
        EMAIL: [{ VALUE: s.email, VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: s.telefono, VALUE_TYPE: "WORK" }],
        SOURCE_DESCRIPTION: "lynxsurfaces.com, formulario de asesoría",
        COMMENTS: comentarios,
        ...(distribuidor?.bitrixUserId ? { ASSIGNED_BY_ID: distribuidor.bitrixUserId } : {}),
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
