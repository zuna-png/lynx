"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { APLICACIONES } from "@/data/aplicaciones";
import { DISTRIBUIDORES, ESTADOS } from "@/data/distribuidores";
import { ETAPAS, LIMITES_ASESORIA as MAX, NECESIDADES, PERFILES, validar, type Errores, type SolicitudAsesoria } from "@/lib/asesoria";
import { TIEMPO_COTIZACION } from "@/lib/contacto";
import { whatsappUrl } from "@/lib/whatsapp";
import { Boton } from "./Boton";
import Turnstile from "./Turnstile";
import { Ejemplo } from "./ui";

const VACIA: SolicitudAsesoria = {
  necesidad: "cotizacion", nombre: "", empresa: "", perfil: "", email: "", telefono: "", estado: "", aplicacion: "",
  etapa: "", m2: "", mensaje: "", tieneDistribuidor: "", distribuidorId: "", privacidad: false, sitio: "",
};

const campo =
  "mt-2 block w-full min-h-[48px] rounded-xl border border-niebla bg-blanco px-4 text-[16px] text-grafito placeholder:text-grafito-suave/70 focus:border-quirofano focus:outline-none focus:ring-2 focus:ring-quirofano/25 aria-[invalid=true]:border-red-700";

function Campo({ id, label, error, opcional, children }: { id: string; label: string; error?: string; opcional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-medium">
        {label}
        {opcional && <span className="font-normal text-grafito-suave"> (opcional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[14px] text-red-700">{error}</p>}
    </div>
  );
}

export default function FormularioAsesoria({ necesidadInicial = "cotizacion" }: { necesidadInicial?: "cotizacion" | "asesoria" }) {
  const [s, setS] = useState<SolicitudAsesoria>({ ...VACIA, necesidad: necesidadInicial });
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado" | "error">("editando");
  const [token, setToken] = useState("");
  const [reinicio, setReinicio] = useState(0);
  const [atiende, setAtiende] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");

  // Prellenado desde las páginas de aplicación: /cotizar?aplicacion=<slug>&distribuidor=<id>
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const app = q.get("aplicacion");
    const dist = q.get("distribuidor");
    if (app && APLICACIONES.some((a) => a.slug === app)) setS((v) => ({ ...v, aplicacion: app }));
    if (dist && DISTRIBUIDORES.some((d) => d.id === dist)) setS((v) => ({ ...v, tieneDistribuidor: "si", distribuidorId: dist }));
  }, []);

  const set = <K extends keyof SolicitudAsesoria>(k: K, v: SolicitudAsesoria[K]) => {
    setS((prev) => ({ ...prev, [k]: v }));
    if (errores[k]) setErrores((prev) => ({ ...prev, [k]: undefined }));
  };

  const a11y = (k: keyof SolicitudAsesoria) => ({
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `${k}-error` : undefined,
  });

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validar(s);
    setErrores(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    setEstado("enviando");
    try {
      const res = await fetch("/api/asesoria", {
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
      setAtiende(json.atiende);
      setEstado("enviado");
    } catch {
      setErrorGeneral("No hay conexión. Intente de nuevo o escríbanos por WhatsApp.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-cove bg-blanco p-8 sm:p-12">
        <h2 className="text-3xl font-semibold tracking-[-0.02em]">Recibimos su solicitud.</h2>
        <p className="mt-4 text-lg text-grafito-suave max-w-[36rem]">
          {atiende ? <><strong className="text-grafito font-medium">{atiende}</strong> lo contactará</> : "Lo contactaremos"}
          {" "}para revisar su proyecto. {TIEMPO_COTIZACION}.
        </p>
        <Boton href="/proyectos" variante="secundario" className="mt-8">Ver proyectos mientras tanto</Boton>
      </div>
    );
  }

  const distribuidorEnZona = s.estado ? DISTRIBUIDORES.find((d) => d.estados.includes(s.estado)) : undefined;

  return (
    <form onSubmit={enviar} noValidate aria-busy={estado === "enviando"} className="relative rounded-cove bg-blanco p-6 sm:p-10">
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>No llenar <input tabIndex={-1} autoComplete="off" value={s.sitio} onChange={(e) => set("sitio", e.target.value)} /></label>
      </div>

      <fieldset aria-describedby={errores.necesidad ? "necesidad-error" : undefined}>
        <legend className="font-display text-xl font-medium">¿Qué necesita?</legend>
        <div className="mt-4 flex flex-wrap gap-3" id="necesidad" tabIndex={-1}>
          {(["cotizacion", "asesoria"] as const).map((v) => (
            <label
              key={v}
              className={`inline-flex items-center gap-3 min-h-[48px] px-5 rounded-full border cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-quirofano ${
                s.necesidad === v ? "border-quirofano bg-bruma/60" : "border-niebla"
              }`}
            >
              <input type="radio" name="necesidad" value={v} checked={s.necesidad === v} onChange={() => set("necesidad", v)} className="accent-quirofano h-4 w-4" />
              {NECESIDADES[v]}
            </label>
          ))}
        </div>
        {errores.necesidad && <p id="necesidad-error" className="mt-1.5 text-[14px] text-red-700">{errores.necesidad}</p>}
      </fieldset>

      <fieldset className="mt-10">
        <legend className="font-display text-xl font-medium">Sobre usted</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Campo id="nombre" label="Nombre" error={errores.nombre}>
            <input id="nombre" maxLength={MAX.nombre} autoComplete="name" className={campo} value={s.nombre} onChange={(e) => set("nombre", e.target.value)} {...a11y("nombre")} />
          </Campo>
          <Campo id="empresa" label="Despacho o empresa" opcional>
            <input id="empresa" maxLength={MAX.empresa} autoComplete="organization" className={campo} value={s.empresa} onChange={(e) => set("empresa", e.target.value)} />
          </Campo>
          <Campo id="perfil" label="¿Qué lo describe mejor?" error={errores.perfil}>
            <select id="perfil" className={campo} value={s.perfil} onChange={(e) => set("perfil", e.target.value)} {...a11y("perfil")}>
              <option value="">Elija una opción</option>
              {PERFILES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Campo>
          <Campo id="email" label="Correo" error={errores.email}>
            <input id="email" maxLength={MAX.email} type="email" autoComplete="email" inputMode="email" className={campo} value={s.email} onChange={(e) => set("email", e.target.value)} {...a11y("email")} />
          </Campo>
          <Campo id="telefono" label="Teléfono o WhatsApp" error={errores.telefono}>
            <input id="telefono" maxLength={MAX.telefono} type="tel" autoComplete="tel" inputMode="tel" className={campo} value={s.telefono} onChange={(e) => set("telefono", e.target.value)} {...a11y("telefono")} />
          </Campo>
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="font-display text-xl font-medium">Sobre el proyecto</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Campo id="aplicacion" label="Tipo de proyecto" error={errores.aplicacion}>
            <select id="aplicacion" className={campo} value={s.aplicacion} onChange={(e) => set("aplicacion", e.target.value)} {...a11y("aplicacion")}>
              <option value="">Elija una opción</option>
              {APLICACIONES.map((a) => <option key={a.slug} value={a.slug}>{a.titulo}</option>)}
            </select>
          </Campo>
          <Campo id="estado" label="Estado donde está el proyecto" error={errores.estado}>
            <select id="estado" className={campo} value={s.estado} onChange={(e) => set("estado", e.target.value)} {...a11y("estado")}>
              <option value="">Elija un estado</option>
              {ESTADOS.map((e) => <option key={e}>{e}</option>)}
            </select>
          </Campo>
          <Campo id="etapa" label="Etapa" opcional>
            <select id="etapa" className={campo} value={s.etapa} onChange={(e) => set("etapa", e.target.value)}>
              <option value="">Elija una opción</option>
              {ETAPAS.map((e) => <option key={e}>{e}</option>)}
            </select>
          </Campo>
          <Campo id="m2" label="Superficie aproximada en m²" opcional>
            <input id="m2" maxLength={MAX.m2} inputMode="decimal" className={campo} value={s.m2} onChange={(e) => set("m2", e.target.value)} />
          </Campo>
          <div className="sm:col-span-2">
            <Campo id="mensaje" label="Cuéntenos del proyecto" opcional>
              <textarea
                id="mensaje"
                maxLength={MAX.mensaje}
                rows={4}
                placeholder="Piezas, medidas, color o marca que tiene en mente, fecha de obra…"
                className={`${campo} py-3`}
                value={s.mensaje}
                onChange={(e) => set("mensaje", e.target.value)}
              />
            </Campo>
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-10" aria-describedby={errores.tieneDistribuidor ? "tieneDistribuidor-error" : undefined}>
        <legend className="font-display text-xl font-medium">¿Ya trabaja con un distribuidor LYNX?</legend>
        <p className="mt-1 text-[15px] text-grafito-suave">
          Atendemos cada proyecto a través de un distribuidor autorizado.
        </p>
        <div className="mt-4 flex flex-wrap gap-3" id="tieneDistribuidor" tabIndex={-1}>
          {(["si", "no"] as const).map((v) => (
            <label
              key={v}
              className={`inline-flex items-center gap-3 min-h-[48px] px-5 rounded-full border cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-quirofano ${
                s.tieneDistribuidor === v ? "border-quirofano bg-bruma/60" : "border-niebla"
              }`}
            >
              <input type="radio" name="tieneDistribuidor" value={v} checked={s.tieneDistribuidor === v} onChange={() => set("tieneDistribuidor", v)} className="accent-quirofano h-4 w-4" />
              {v === "si" ? "Sí" : "No, asígnenme uno"}
            </label>
          ))}
        </div>
        {errores.tieneDistribuidor && <p id="tieneDistribuidor-error" className="mt-1.5 text-[14px] text-red-700">{errores.tieneDistribuidor}</p>}

        {s.tieneDistribuidor === "si" && (
          <div className="mt-5 max-w-md">
            <Campo id="distribuidorId" label="Su distribuidor" error={errores.distribuidorId}>
              <select id="distribuidorId" className={campo} value={s.distribuidorId} onChange={(e) => set("distribuidorId", e.target.value)} {...a11y("distribuidorId")}>
                <option value="">Elija su distribuidor</option>
                {DISTRIBUIDORES.map((d) => <option key={d.id} value={d.id}>{d.nombre}, {d.ciudad}</option>)}
              </select>
            </Campo>
            {DISTRIBUIDORES.some((d) => d.ejemplo) && <Ejemplo className="mt-3" />}
          </div>
        )}
        {s.tieneDistribuidor === "no" && (
          <p className="mt-4 text-[15px] text-grafito-suave">
            {distribuidorEnZona
              ? <>Lo atenderá <strong className="font-medium text-grafito">{distribuidorEnZona.nombre}</strong>, distribuidor autorizado en {s.estado}.</>
              : "Le asignaremos el distribuidor autorizado más cercano a su proyecto."}
          </p>
        )}
      </fieldset>

      <div className="mt-10">
        <label className="flex items-start gap-3 min-h-[44px] py-2 text-[15px]">
          <input
            id="privacidad"
            type="checkbox"
            checked={s.privacidad}
            onChange={(e) => set("privacidad", e.target.checked)}
            className="mt-1 h-4 w-4 accent-quirofano"
            {...a11y("privacidad")}
          />
          <span>
            Autorizo a LYNX y a su distribuidor a contactarme sobre este proyecto. Leí el{" "}
            <Link href="/aviso-de-privacidad" className="underline underline-offset-2">aviso de privacidad</Link>.
          </span>
        </label>
        {errores.privacidad && <p id="privacidad-error" className="mt-1.5 text-[14px] text-red-700">{errores.privacidad}</p>}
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
          {estado === "enviando" ? "Enviando solicitud…" : s.necesidad === "cotizacion" ? "Solicitar cotización" : "Solicitar asesoría"}
        </Boton>
      </div>
    </form>
  );
}
