// Alta de prospectos (leads) en Bitrix24 vía webhook entrante.
// Sin B24_WEBHOOK_URL (desarrollo) no envía nada: registra en consola y
// regresa sin error, para poder probar los formularios de punta a punta.

/** En producción sin webhook los leads se perderían en silencio: las rutas deben responder 503. */
export function webhookFaltanteEnProduccion(): boolean {
  return !process.env.B24_WEBHOOK_URL && process.env.VERCEL_ENV === "production";
}

export async function crearLeadBitrix(fields: Record<string, unknown>, origen: string) {
  const base = process.env.B24_WEBHOOK_URL;
  if (!base) {
    const produccion = process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production";
    // En producción no se registran datos personales: solo tipo y destino.
    if (produccion) console.info(`[${origen}] B24_WEBHOOK_URL no configurado; lead NO enviado (destino: ${String(fields.SOURCE_DESCRIPTION ?? origen)})`);
    else console.info(`[${origen}] B24_WEBHOOK_URL no configurado; lead NO enviado:`, fields);
    return;
  }

  const res = await fetch(base.replace(/\/?$/, "/") + "crm.lead.add.json", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { SOURCE_ID: "WEB", ...fields }, params: { REGISTER_SONET_EVENT: "Y" } }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string; error_description?: string };
  if (!res.ok || json.error) {
    throw new Error(`crm.lead.add: ${json.error ?? res.status} ${json.error_description ?? ""}`.trim());
  }
}

export const TIPO_SOLICITUD = {
  cliente: "Web: cliente final",
  distribuidor: "Web: distribuidor",
  altaDistribuidor: "Web: alta de distribuidor",
} as const;

/** ID de usuario Bitrix de la Dirección Comercial (env B24_DIRECCION_COMERCIAL_ID). Pendiente del cliente. */
export function idDireccionComercial(): number | undefined {
  const n = Number(process.env.B24_DIRECCION_COMERCIAL_ID);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

// --- Saneamiento de texto antes de escribir en TITLE, COMMENTS y demás campos de Bitrix ---

// Neutraliza el BBCode de Bitrix: "[url", "[b]", "[/b]"... quedan como "[ url", etc.
const BBCODE = /\[(?=\s*\/?\s*[a-z*])/gi;

/** Campo de una sola línea: sin saltos, sin caracteres de control, sin BBCode. */
export function limpiarLinea(v: unknown): string {
  return String(v ?? "")
    .replace(/[\r\n\u2028\u2029]/g, " ")
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(BBCODE, "[ ");
}

/** Texto libre: conserva saltos de línea simples; colapsa los múltiples y quita control y BBCode. */
export function limpiarMensaje(v: unknown): string {
  return String(v ?? "")
    .replace(/\r\n?|\u2028|\u2029/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .replace(BBCODE, "[ ");
}

/** Bloque final de COMMENTS con el mensaje del usuario, bajo su rótulo. Vacío si no hay mensaje. */
export function bloqueMensaje(v: unknown): string {
  const m = limpiarMensaje(v);
  return m ? `Mensaje del usuario:\n${m}` : "";
}
