import { WHATSAPP, WHATSAPP_MENSAJE } from "./contacto";

/** URL wa.me con el mensaje ya redactado. */
export function whatsappUrl(mensaje: string = WHATSAPP_MENSAJE): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
