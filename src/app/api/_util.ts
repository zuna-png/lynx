import { NextResponse } from "next/server";
import { webhookFaltanteEnProduccion } from "@/lib/bitrix";
import { verificarTurnstile } from "@/lib/turnstile";

// Comprobaciones comunes de las rutas de formularios (no es una ruta).

export const MAX_BYTES = 20 * 1024;

const err = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Devuelve una respuesta de rechazo (403, 415, 413) o null si la petición puede continuar. */
export function rechazar(req: Request): NextResponse | null {
  // Cross-site: se rechaza si el encabezado existe y no es del mismo origen; si falta (curl) se permite.
  const sfs = req.headers.get("sec-fetch-site");
  if (sfs && sfs !== "same-origin" && sfs !== "none") return err("Origen no permitido.", 403);
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    let ok = false;
    try {
      ok = !!host && new URL(origin).host === host;
    } catch {}
    if (!ok) return err("Origen no permitido.", 403);
  }
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json"))
    return err("Tipo de contenido no admitido.", 415);
  const largo = Number(req.headers.get("content-length"));
  if (Number.isFinite(largo) && largo > MAX_BYTES) return err("Solicitud demasiado grande.", 413);
  return null;
}

/**
 * Lee el cuerpo JSON con tope de tamaño. Devuelve el objeto o una respuesta de error.
 * Solo conserva texto y booleanos; cualquier otro tipo se trata como vacío.
 */
export async function leerCuerpo(req: Request): Promise<Record<string, string | boolean> | NextResponse> {
  let texto = "";
  if (req.body) {
    const reader = req.body.getReader();
    const dec = new TextDecoder();
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel().catch(() => {});
        return err("Solicitud demasiado grande.", 413);
      }
      texto += dec.decode(value, { stream: true });
    }
    texto += dec.decode();
  }
  let body: unknown;
  try {
    body = JSON.parse(texto);
  } catch {
    return err("Solicitud inválida.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return err("Solicitud inválida.", 400);
  return Object.fromEntries(
    Object.entries(body).map(([k, v]) => [k, typeof v === "string" || typeof v === "boolean" ? v : ""]),
  );
}

/** 503 genérico si en producción falta el webhook de Bitrix24 (el formulario lo muestra y sugiere WhatsApp). */
export function sinServicio(): NextResponse | null {
  if (!webhookFaltanteEnProduccion()) return null;
  console.error("[api] B24_WEBHOOK_URL no configurado en producción; solicitud rechazada con 503");
  return err("En este momento no podemos recibir su solicitud. Por favor escríbanos por WhatsApp.", 503);
}

/** Verifica Turnstile: devuelve 403 (token inválido), 503 (sin secreto en producción) o null si puede continuar. */
export async function exigirTurnstile(req: Request, token: unknown): Promise<NextResponse | null> {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip");
  const r = await verificarTurnstile(typeof token === "string" ? token : "", ip);
  if (r === "ok") return null;
  if (r === "sin-servicio")
    return err("En este momento no podemos recibir su solicitud. Por favor escríbanos por WhatsApp.", 503);
  return err("No pudimos confirmar que la solicitud la envía una persona. Recargue la página e intente de nuevo.", 403);
}
