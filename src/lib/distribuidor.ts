import { ESTADOS } from "@/data/distribuidores";
import { largosExcedidos } from "@/lib/asesoria";

export const GIROS = [
  "Distribuidor de acabados",
  "Fabricante de cocinas o closets",
  "Constructora",
  "Despacho de arquitectura o diseño",
  "Otro",
] as const;

export type SolicitudDistribuidor = {
  nombre: string;
  empresa: string;
  giro: string;
  email: string;
  telefono: string;
  estado: string;
  ciudad: string;
  mensaje: string;
  privacidad: boolean;
  sitio: string; // honeypot
};

/** Largo máximo por campo (compartido por formulario y servidor). */
export const LIMITES_DISTRIBUIDOR = {
  nombre: 100,
  empresa: 120,
  giro: 60,
  email: 254,
  telefono: 30,
  estado: 80,
  ciudad: 80,
  mensaje: 2000,
  sitio: 200,
} as const;

export type ErroresDistribuidor = Partial<Record<keyof SolicitudDistribuidor, string>>;

export function validarDistribuidor(s: SolicitudDistribuidor): ErroresDistribuidor {
  const e: ErroresDistribuidor = {};
  if ((s.nombre ?? "").trim().length < 2) e.nombre = "Escriba su nombre.";
  if ((s.empresa ?? "").trim().length < 2) e.empresa = "Escriba el nombre de su empresa.";
  if (!GIROS.includes((s.giro ?? "") as (typeof GIROS)[number])) e.giro = "Elija el giro de su empresa.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((s.email ?? "").trim())) e.email = "Escriba un correo válido.";
  if ((s.telefono ?? "").replace(/\D/g, "").length < 10) e.telefono = "Escriba un teléfono de 10 dígitos.";
  if (!ESTADOS.includes(s.estado ?? "")) e.estado = "Elija su estado.";
  if ((s.ciudad ?? "").trim().length < 2) e.ciudad = "Escriba su ciudad.";
  if (s.privacidad !== true) e.privacidad = "Necesitamos su autorización para contactarlo.";
  return { ...e, ...largosExcedidos(s, LIMITES_DISTRIBUIDOR) };
}
