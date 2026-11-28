// Fuente única de los datos de contacto públicos de LYNX.
// Todos los componentes leen de aquí.
//
// ⚠ POR CONFIRMAR CON EL CLIENTE (PLAN.md §8, pregunta 2):
// teléfono, correo y dirección vienen del sitio de 2015, que tiene datos
// contradictorios. El WhatsApp es un placeholder.

/** Teléfono para `tel:` (internacional, con +, sin espacios). */
export const TELEFONO = "+523338250572";
/** Teléfono tal como se muestra. */
export const TELEFONO_LEGIBLE = "33 3825 0572";

/** WhatsApp para wa.me (internacional, sin +, sin espacios). TODO: número real. */
export const WHATSAPP = "523300000000";
export const WHATSAPP_MENSAJE =
  "Hola LYNX, quiero asesoría en superficies sólidas para un proyecto.";

export const EMAIL = "sac@lynxsurfaces.com";

/** Oficinas comerciales, una línea por elemento. */
export const DIRECCION = [
  "Niños Héroes 1880, Col. Americana",
  "Guadalajara, Jalisco, C.P. 44160",
];

/** Política del grupo; fortaleza reconocida por los distribuidores. */
export const TIEMPO_COTIZACION = "Cotización en 48 horas o menos";
