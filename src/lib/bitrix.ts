// Alta de prospectos (leads) en Bitrix24 vía webhook entrante.
// Sin B24_WEBHOOK_URL (desarrollo) no envía nada: registra en consola y
// regresa sin error, para poder probar los formularios de punta a punta.

export async function crearLeadBitrix(fields: Record<string, unknown>, origen: string) {
  const base = process.env.B24_WEBHOOK_URL;
  if (!base) {
    console.info(`[${origen}] B24_WEBHOOK_URL no configurado; lead NO enviado:`, fields);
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
