// Solicitud de cotización de un distribuidor autorizado: validación compartida
// entre el formulario (cliente) y /api/cotizacion-distribuidor (servidor).

import { DISTRIBUIDORES, ESTADOS } from "@/data/distribuidores";
import { APLICACIONES } from "@/data/aplicaciones";
import { largosExcedidos } from "@/lib/asesoria";

export const OTRO_DISTRIBUIDOR = "otro";

export type SolicitudCotizacionDistribuidor = {
  distribuidorId: string; // id de DISTRIBUIDORES o "otro"
  empresa: string; // solo si distribuidorId es "otro"
  ejecutivo: string;
  email: string;
  telefono: string;
  proyecto: string;
  clienteFinal: string;
  ciudad: string;
  estado: string;
  aplicacion: string;
  m2: string;
  fechaRequerida: string; // AAAA-MM-DD
  ligaPlanos: string;
  mensaje: string;
  privacidad: boolean;
  sitio: string; // honeypot
};

/** Largo máximo por campo (compartido por formulario y servidor). */
export const LIMITES_COTIZACION_DISTRIBUIDOR = {
  distribuidorId: 60,
  empresa: 120,
  ejecutivo: 100,
  email: 254,
  telefono: 30,
  proyecto: 150,
  clienteFinal: 120,
  ciudad: 80,
  estado: 80,
  aplicacion: 60,
  m2: 20,
  fechaRequerida: 10,
  ligaPlanos: 500,
  mensaje: 2000,
  sitio: 200,
} as const;

export type ErroresCotizacionDistribuidor = Partial<Record<keyof SolicitudCotizacionDistribuidor, string>>;

export function validarCotizacionDistribuidor(s: SolicitudCotizacionDistribuidor): ErroresCotizacionDistribuidor {
  const e: ErroresCotizacionDistribuidor = {};
  const conocido = DISTRIBUIDORES.some((d) => d.id === s.distribuidorId);
  if (!conocido && s.distribuidorId !== OTRO_DISTRIBUIDOR) e.distribuidorId = "Elija su empresa.";
  if (s.distribuidorId === OTRO_DISTRIBUIDOR && (s.empresa ?? "").trim().length < 2)
    e.empresa = "Escriba el nombre de su empresa.";
  if ((s.ejecutivo ?? "").trim().length < 2) e.ejecutivo = "Escriba su nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((s.email ?? "").trim())) e.email = "Escriba un correo válido.";
  if ((s.telefono ?? "").replace(/\D/g, "").length < 10) e.telefono = "Escriba un teléfono de 10 dígitos.";
  if ((s.proyecto ?? "").trim().length < 2) e.proyecto = "Escriba el nombre del proyecto.";
  if ((s.ciudad ?? "").trim().length < 2) e.ciudad = "Escriba la ciudad del proyecto.";
  if (!ESTADOS.includes(s.estado)) e.estado = "Elija el estado del proyecto.";
  if (!APLICACIONES.some((a) => a.slug === s.aplicacion)) e.aplicacion = "Elija el sector.";
  if ((s.ligaPlanos ?? "").trim() && !/^https?:\/\/\S+$/i.test(s.ligaPlanos.trim()))
    e.ligaPlanos = "Pegue una liga completa, por ejemplo https://drive.google.com/…";
  if ((s.fechaRequerida ?? "").trim() && !/^\d{4}-\d{2}-\d{2}$/.test(s.fechaRequerida.trim()))
    e.fechaRequerida = "Escriba la fecha con el formato AAAA-MM-DD.";
  if (s.privacidad !== true) e.privacidad = "Necesitamos su autorización para contactarlo.";
  return { ...e, ...largosExcedidos(s, LIMITES_COTIZACION_DISTRIBUIDOR) };
}
