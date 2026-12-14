// Solicitud de cliente final (cotización o asesoría): validación y enrutado al distribuidor.
// Lo usan el formulario (cliente) y la ruta /api/asesoria (servidor).

import { DISTRIBUIDORES, ESTADOS, SIN_DISTRIBUIDOR, distribuidorPorEstado } from "@/data/distribuidores";
import { APLICACIONES } from "@/data/aplicaciones";

export const PERFILES = [
  "Arquitecto o diseñador",
  "Constructora o desarrollador",
  "Institución de salud",
  "Empresa o comercio",
  "Particular",
] as const;

export const ETAPAS = ["Diseño o anteproyecto", "Especificación o licitación", "Obra en proceso"] as const;

export const NECESIDADES = {
  cotizacion: "Cotización",
  asesoria: "Asesoría técnica (planos, viabilidad)",
} as const;

export type SolicitudAsesoria = {
  necesidad: "cotizacion" | "asesoria" | "";
  nombre: string;
  empresa: string;
  perfil: string;
  email: string;
  telefono: string;
  estado: string;
  aplicacion: string;
  etapa: string;
  m2: string;
  mensaje: string;
  tieneDistribuidor: "si" | "no" | "";
  distribuidorId: string;
  privacidad: boolean;
  sitio: string; // honeypot: los humanos lo dejan vacío
};

export type Errores = Partial<Record<keyof SolicitudAsesoria, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validar(s: SolicitudAsesoria): Errores {
  const e: Errores = {};
  if (s.necesidad !== "cotizacion" && s.necesidad !== "asesoria") e.necesidad = "Indíquenos qué necesita.";
  if ((s.nombre ?? "").trim().length < 2) e.nombre = "Escriba su nombre.";
  if (!PERFILES.includes((s.perfil ?? "") as (typeof PERFILES)[number])) e.perfil = "Elija la opción que mejor lo describe.";
  if (!EMAIL_RE.test((s.email ?? "").trim())) e.email = "Escriba un correo válido, por ejemplo nombre@despacho.com.";
  if ((s.telefono ?? "").replace(/\D/g, "").length < 10) e.telefono = "Escriba un teléfono de 10 dígitos.";
  if (!ESTADOS.includes(s.estado ?? "")) e.estado = "Elija el estado donde está el proyecto.";
  if (!APLICACIONES.some((a) => a.slug === s.aplicacion)) e.aplicacion = "Elija el tipo de proyecto.";
  if (s.tieneDistribuidor !== "si" && s.tieneDistribuidor !== "no") e.tieneDistribuidor = "Indíquenos si ya trabaja con un distribuidor.";
  if (s.tieneDistribuidor === "si" && !DISTRIBUIDORES.some((d) => d.id === s.distribuidorId))
    e.distribuidorId = "Elija su distribuidor.";
  if (s.privacidad !== true) e.privacidad = "Necesitamos su autorización para contactarlo.";
  return e;
}

/** Decide quién atiende: el distribuidor elegido, el de la zona o la Dirección Comercial. */
export function enrutar(s: SolicitudAsesoria) {
  const elegido = s.tieneDistribuidor === "si" ? DISTRIBUIDORES.find((d) => d.id === s.distribuidorId) : undefined;
  const asignado = elegido ?? distribuidorPorEstado(s.estado);
  return {
    distribuidor: asignado,
    atiende: asignado?.nombre ?? SIN_DISTRIBUIDOR,
    motivo: elegido ? "elegido por el cliente" : asignado ? "por zona" : "sin distribuidor en la zona",
  };
}
