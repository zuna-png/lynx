"use client";

import Link from "next/link";
import { useState } from "react";
import { ESTADOS } from "@/data/distribuidores";
import { GIROS, LIMITES_DISTRIBUIDOR as MAX, validarDistribuidor, type ErroresDistribuidor, type SolicitudDistribuidor } from "@/lib/distribuidor";
import { whatsappUrl } from "@/lib/whatsapp";
import { Boton } from "./Boton";
import Turnstile from "./Turnstile";

const VACIA: SolicitudDistribuidor = {
  nombre: "", empresa: "", giro: "", email: "", telefono: "", estado: "", ciudad: "", mensaje: "", privacidad: false, sitio: "",
};

const campo =
  "mt-2 block w-full min-h-[48px] rounded-xl border border-niebla bg-alba px-4 text-[16px] focus:border-quirofano focus:outline-none focus:ring-2 focus:ring-quirofano/25 aria-[invalid=true]:border-red-700";

type Clave = keyof SolicitudDistribuidor;

export default function FormularioDistribuidor() {
  const [s, setS] = useState(VACIA);
  const [errores, setErrores] = useState<ErroresDistribuidor>({});
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado" | "error">("editando");
  const [token, setToken] = useState("");
  const [reinicio, setReinicio] = useState(0);

  const set = <K extends Clave>(k: K, v: SolicitudDistribuidor[K]) => {
    setS((p) => ({ ...p, [k]: v }));
    if (errores[k]) setErrores((p) => ({ ...p, [k]: undefined }));
  };
  const a11y = (k: Clave) => ({
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `d-${k}-error` : undefined,
  });
  const MsgError = ({ k }: { k: Clave }) =>
    errores[k] ? <p id={`d-${k}-error`} className="mt-1.5 text-[14px] text-red-700">{errores[k]}</p> : null;

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validarDistribuidor(s);
    setErrores(e);
    if (Object.keys(e).length) {
      document.getElementById(`d-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const res = await fetch("/api/distribuidor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...s, turnstile: token }) });
      const json = await res.json();
      if (!json.ok) {
        setReinicio((n) => n + 1);
        if (json.errores) setErrores(json.errores);
        setEstado("error");
        return;
      }
      setEstado("enviado");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-cove bg-alba p-8 sm:p-10 self-start">
        <h3 className="text-2xl font-semibold tracking-[-0.015em]">Recibimos su solicitud.</h3>
        <p className="mt-3 text-grafito-suave">La Dirección Comercial de LYNX lo contactará para conocer su empresa y su zona.</p>
      </div>
    );
  }

  const texto = (k: "nombre" | "empresa" | "email" | "telefono" | "ciudad", label: string, extra: object = {}) => (
    <div>
      <label htmlFor={`d-${k}`} className="text-[15px] font-medium">{label}</label>
      <input id={`d-${k}`} maxLength={MAX[k]} className={campo} value={s[k]} onChange={(e) => set(k, e.target.value)} {...extra} {...a11y(k)} />
      <MsgError k={k} />
    </div>
  );

  return (
    <form onSubmit={enviar} noValidate aria-busy={estado === "enviando"} className="relative rounded-cove bg-alba p-6 sm:p-10 self-start">
      <div aria-hidden className="absolute -left-[9999px]">
        <label>No llenar <input tabIndex={-1} autoComplete="off" value={s.sitio} onChange={(e) => set("sitio", e.target.value)} /></label>
      </div>

      <h3 className="font-display text-xl font-medium">Solicite información para distribuir</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {texto("nombre", "Nombre", { autoComplete: "name" })}
        {texto("empresa", "Empresa", { autoComplete: "organization" })}
        <div className="sm:col-span-2">
          <label htmlFor="d-giro" className="text-[15px] font-medium">Giro de su empresa</label>
          <select id="d-giro" className={campo} value={s.giro} onChange={(e) => set("giro", e.target.value)} {...a11y("giro")}>
            <option value="">Elija una opción</option>
            {GIROS.map((g) => <option key={g}>{g}</option>)}
          </select>
          <MsgError k="giro" />
        </div>
        {texto("email", "Correo", { type: "email", autoComplete: "email", inputMode: "email" })}
        {texto("telefono", "Teléfono", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
        <div>
          <label htmlFor="d-estado" className="text-[15px] font-medium">Estado</label>
          <select id="d-estado" className={campo} value={s.estado} onChange={(e) => set("estado", e.target.value)} {...a11y("estado")}>
            <option value="">Elija un estado</option>
            {ESTADOS.map((e) => <option key={e}>{e}</option>)}
          </select>
          <MsgError k="estado" />
        </div>
        {texto("ciudad", "Ciudad", { autoComplete: "address-level2" })}
        <div className="sm:col-span-2">
          <label htmlFor="d-mensaje" className="text-[15px] font-medium">
            Cuéntenos de su empresa <span className="font-normal text-grafito-suave">(opcional)</span>
          </label>
          <textarea id="d-mensaje" maxLength={MAX.mensaje} rows={3} className={`${campo} py-3`} value={s.mensaje} onChange={(e) => set("mensaje", e.target.value)} />
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 min-h-[44px] py-2 text-[15px]">
        <input id="d-privacidad" type="checkbox" checked={s.privacidad} onChange={(e) => set("privacidad", e.target.checked)} className="mt-1 h-4 w-4 accent-quirofano" {...a11y("privacidad")} />
        <span>
          Autorizo a LYNX a contactarme. Leí el <Link href="/aviso-de-privacidad" className="underline underline-offset-2">aviso de privacidad</Link>.
        </span>
      </label>
      <MsgError k="privacidad" />

      <Turnstile onToken={setToken} reinicio={reinicio} />

      {estado === "error" && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-800">
          No pudimos enviar su solicitud.{" "}
          {Object.values(errores).some(Boolean) ? "Revise los campos marcados o" : "Intente de nuevo más tarde o"}{" "}
          <a href={whatsappUrl("Hola LYNX, me interesa ser distribuidor.")} target="_blank" rel="noopener noreferrer" className="underline">escríbanos por WhatsApp</a>.
        </p>
      )}

      <div className="mt-8 pb-16 sm:pb-0">
        <Boton type="submit" disabled={estado === "enviando"} className="w-full sm:w-auto">
          {estado === "enviando" ? "Enviando solicitud…" : "Enviar solicitud"}
        </Boton>
      </div>
    </form>
  );
}
