import { NextResponse } from "next/server";
import { TIPO_SOLICITUD, crearLeadBitrix, idDireccionComercial } from "@/lib/bitrix";
import { OTRO_DISTRIBUIDOR, validarCotizacionDistribuidor, type SolicitudCotizacionDistribuidor } from "@/lib/cotizacion-distribuidor";
import { DISTRIBUIDORES } from "@/data/distribuidores";
import { aplicacionPorSlug } from "@/data/aplicaciones";

// Cotización de proyecto pedida por un distribuidor: siempre a la Dirección Comercial,
// nunca se reasigna a otro distribuidor.
// TODO antes de producción: Cloudflare Turnstile + límite de envíos por IP.

export async function POST(req: Request) {
  let s: SolicitudCotizacionDistribuidor;
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
    }
    // Solo texto y booleanos; cualquier otro tipo se trata como vacío.
    s = Object.fromEntries(
      Object.entries(body).map(([k, v]) => [k, typeof v === "string" || typeof v === "boolean" ? v : ""]),
    ) as unknown as SolicitudCotizacionDistribuidor;
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }
  if (s.sitio) return NextResponse.json({ ok: true });

  const errores = validarCotizacionDistribuidor(s);
  if (Object.keys(errores).length) return NextResponse.json({ ok: false, errores }, { status: 422 });

  const d = DISTRIBUIDORES.find((x) => x.id === s.distribuidorId);
  const empresa = d ? d.nombre : s.empresa.trim();
  const app = aplicacionPorSlug(s.aplicacion)?.titulo ?? s.aplicacion;
  const responsable = idDireccionComercial();
  const comentarios = [
    "Tipo: Distribuidor (cotización de proyecto)",
    `Distribuidor: ${empresa}${d?.ejemplo && s.distribuidorId !== OTRO_DISTRIBUIDOR ? " [ejemplo]" : ""}`,
    `Ejecutivo: ${s.ejecutivo.trim()}`,
    `Proyecto: ${s.proyecto.trim()}`,
    s.clienteFinal?.trim() && `Cliente final: ${s.clienteFinal.trim()}`,
    `Sector: ${app}`,
    `Zona: ${s.ciudad.trim()}, ${s.estado}`,
    s.m2?.trim() && `Superficie aprox.: ${s.m2.trim()} m²`,
    s.fechaRequerida?.trim() && `Fecha requerida: ${s.fechaRequerida.trim()}`,
    s.ligaPlanos?.trim() && `Planos: ${s.ligaPlanos.trim()}`,
    s.mensaje?.trim() && `Mensaje: ${s.mensaje.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await crearLeadBitrix(
      {
        TITLE: `Web LYNX distribuidor: ${s.proyecto.trim()}, ${s.ciudad.trim()}, ${s.estado}`,
        NAME: s.ejecutivo.trim(),
        COMPANY_TITLE: empresa,
        EMAIL: [{ VALUE: s.email.trim(), VALUE_TYPE: "WORK" }],
        PHONE: [{ VALUE: s.telefono.trim(), VALUE_TYPE: "WORK" }],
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
