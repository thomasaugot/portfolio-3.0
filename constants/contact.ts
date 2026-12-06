/**
 * WhatsApp number in international format, digits only (e.g. "34600111222").
 * Empty = every WhatsApp link stays hidden.
 */
export const WHATSAPP_NUMBER = "34684736469"

export const whatsappHref = (text?: string) =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}` : null

/** The lowest price shown for a website, in euros. */
export const PRICE_FROM_EUR = 1500
