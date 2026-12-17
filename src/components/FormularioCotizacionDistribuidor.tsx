"use client";

import Link from "next/link";
import { useState } from "react";
import { APLICACIONES } from "@/data/aplicaciones";
import { DISTRIBUIDORES, ESTADOS } from "@/data/distribuidores";
import {
  LIMITES_COTIZACION_DISTRIBUIDOR as MAX,
  OTRO_DISTRIBUIDOR,
  validarCotizacionDistribuidor,
  type ErroresCotizacionDistribuidor,
  type SolicitudCotizacionDistribuidor,
} from "@/lib/cotizacion-distribuidor";
import { whatsappUrl } from "@/lib/whatsapp";
import { Boton } from "./Boton";
import Turnstile from "./Turnstile";
import { Ejemplo } from "./ui";

const VACIA: SolicitudCotizacionDistribuidor = {
  distribuidorId: "", empresa: "", ejecutivo: "", email: "", telefono: "", proyecto: "", clienteFinal: "",
  ciudad: "", estado: "", aplicacion: "", m2: "", fechaRequerida: "", ligaPlanos: "", mensaje: "",
  privacidad: false, sitio: "",
};

const campo =
  "mt-2 block w-full min-h-[48px] rounded-xl border border-niebla bg-blanco px-4 text-[16px] text-grafito placeholder:text-grafito-suave/70 focus:border-quirofano focus:outline-none focus:ring-2 focus:ring-quirofano/25 aria-[invalid=true]:border-red-700";

type Clave = keyof SolicitudCotizacionDistribuidor;

export default function FormularioCotizacionDistribuidor() {
  const [s, setS] = useState(VACIA);
  const [errores, setErrores] = useState<ErroresCotizacionDistribuidor>({});
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado" | "error">("editando");
  const [token, setToken] = useState("");
  const [reinicio, setReinicio] = useState(0);
  const [errorGeneral, setErrorGeneral] = useState("");

  const set = <K extends Clave>(k: K, v: SolicitudCotizacionDistribuidor[K]) => {
    setS((p) => ({ ...p, [k]: v }));
    if (errores[k]) setErrores((p) => ({ ...p, [k]: undefined }));
  };
  const a11y = (k: Clave) => ({
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `cd-${k}-error` : undefined,
  });
  const MsgError = ({ k }: { k: Clave }) =>
    errores[k] ? <p id={`cd-${k}-error`} className="mt-1.5 text-[14px] text-red-700">{errores[k]}</p> : null;

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validarCotizacionDistribuidor(s);
    setErrores(e);
    if (Object.keys(e).length) {
      document.getElementById(`cd-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const res = await fetch("/api/cotizacion-distribuidor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...s, turnstile: token }),
      });
      const json = await res.json();
      if (!json.ok) {
        setReinicio((n) => n + 1);
        if (json.errores) setErrores(json.errores);
        setErrorGeneral(json.error ?? "Revise los campos marcados.");
        setEstado("error");
        return;
      }
      setEstado("enviado");
    } catch {
      setErrorGeneral("No hay conexión. Intente de nuevo o escríbanos por WhatsApp.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-cove bg-blanco p-8 sm:p-12 self-start">
        <h2 className="text-3xl font-semibold tracking-[-0.02em]">Recibimos su solicitud.</h2>
        <p className="mt-4 text-lg text-grafito-suave max-w-[36rem]">
          Nuestro equipo comercial le envía la cotización técnica en 48 horas.
        </p>
      </div>
    );
  }

  const texto = (k: "empresa" | "ejecutivo" | "email" | "telefono" | "proyecto" | "clienteFinal" | "ciudad" | "m2" | "ligaPlanos", label: string, extra: object = {}, opcional = false, ayuda?: string) => (
    <div>
      <label htmlFor={`cd-${k}`} className="text-[15px] font-medium">
        {label}
        {opcional && <span className="font-normal text-grafito-suave"> (opcional)</span>}
      </label>
      <input id={`cd-${k}`} maxLength={MAX[k]} className={campo} value={s[k]} onChange={(e) => set(k, e.target.value)} {...extra} {...a11y(k)} />
      {ayuda && <p className="mt-1.5 text-[14px] text-grafito-suave">{ayuda}</p>}
      <MsgError k={k} />
    </div>
  );

  return (
    <form onSubmit={enviar} noValidate aria-busy={estado === "enviando"} className="relative rounded-cove bg-blanco p-6 sm:p-10 self-start">
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>No llenar <input tabIndex={-1} autoComplete="off" value={s.sitio} onChange={(e) => set("sitio", e.target.value)} /></label>
      </div>

      <fieldset>
        <legend className="font-display text-xl font-medium">Su empresa</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="cd-distribuidorId" className="text-[15px] font-medium">Empresa distribuidora</label>
            <select id="cd-distribuidorId" className={campo} value={s.distribuidorId} onChange={(e) => set("distribuidorId", e.target.value)} {...a11y("distribuidorId")}>
              <option value="">Elija su empresa</option>
              {DISTRIBUIDORES.map((d) => <option key={d.id} value={d.id}>{d.nombre}, {d.ciudad}</option>)}
              <option value={OTRO_DISTRIBUIDOR}>Mi empresa no aparece en la lista</option>
            </select>
            <MsgError k="distribuidorId" />
            {DISTRIBUIDORES.some((d) => d.ejemplo) && <Ejemplo className="mt-3" />}
          </div>
          {s.distribuidorId === OTRO_DISTRIBUIDOR && (
            <div className="sm:col-span-2">{texto("empresa", "Nombre de su empresa", { autoComplete: "organization" })}</div>
          )}
          {texto("ejecutivo", "Su nombre", { autoComplete: "name" })}
          {texto("email", "Correo", { type: "email", autoComplete: "email", inputMode: "email" })}
          {texto("telefono", "Teléfono o WhatsApp", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="font-display text-xl font-medium">El proyecto</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {texto("proyecto", "Nombre del proyecto")}
          {texto("clienteFinal", "Cliente final", {}, true)}
          {texto("ciudad", "Ciudad", { autoComplete: "address-level2" })}
          <div>
            <label htmlFor="cd-estado" className="text-[15px] font-medium">Estado</label>
            <select id="cd-estado" className={campo} value={s.estado} onChange={(e) => set("estado", e.target.value)} {...a11y("estado")}>
              <option value="">Elija un estado</option>
              {ESTADOS.map((e) => <option key={e}>{e}</option>)}
            </select>
            <MsgError k="estado" />
          </div>
          <div>
            <label htmlFor="cd-aplicacion" className="text-[15px] font-medium">Sector</label>
            <select id="cd-aplicacion" className={campo} value={s.aplicacion} onChange={(e) => set("aplicacion", e.target.value)} {...a11y("aplicacion")}>
              <option value="">Elija una opción</option>
              {APLICACIONES.map((a) => <option key={a.slug} value={a.slug}>{a.titulo}</option>)}
            </select>
            <MsgError k="aplicacion" />
          </div>
          {texto("m2", "Superficie aproximada en m²", { inputMode: "decimal" }, true)}
          <div>
            <label htmlFor="cd-fechaRequerida" className="text-[15px] font-medium">
              Fecha requerida<span className="font-normal text-grafito-suave"> (opcional)</span>
            </label>
            <input id="cd-fechaRequerida" type="date" className={campo} value={s.fechaRequerida} onChange={(e) => set("fechaRequerida", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            {texto("ligaPlanos", "Liga a los planos", { type: "url", inputMode: "url", placeholder: "https://" }, true, "Drive, Dropbox o WeTransfer, con acceso de lectura.")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cd-mensaje" className="text-[15px] font-medium">
              Comentarios<span className="font-normal text-grafito-suave"> (opcional)</span>
            </label>
            <textarea id="cd-mensaje" maxLength={MAX.mensaje} rows={4} className={`${campo} py-3`} value={s.mensaje} onChange={(e) => set("mensaje", e.target.value)} />
          </div>
        </div>
      </fieldset>

      <div className="mt-10">
        <label className="flex items-start gap-3 min-h-[44px] py-2 text-[15px]">
          <input id="cd-privacidad" type="checkbox" checked={s.privacidad} onChange={(e) => set("privacidad", e.target.checked)} className="mt-1 h-4 w-4 accent-quirofano" {...a11y("privacidad")} />
          <span>
            Autorizo a LYNX a contactarme sobre esta solicitud. Leí el{" "}
            <Link href="/aviso-de-privacidad" className="underline underline-offset-2">aviso de privacidad</Link>.
          </span>
        </label>
        <MsgError k="privacidad" />
      </div>

      <Turnstile onToken={setToken} reinicio={reinicio} />

      {estado === "error" && errorGeneral && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-800">
          {errorGeneral}{" "}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline">Escribir por WhatsApp</a>
        </p>
      )}

      <div className="mt-8 pb-16 sm:pb-0">
        <Boton type="submit" disabled={estado === "enviando"} className="w-full sm:w-auto">
          {estado === "enviando" ? "Enviando solicitud…" : "Solicitar cotización técnica"}
        </Boton>
      </div>
    </form>
  );
}
