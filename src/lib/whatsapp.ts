/**
 * Monta o link de WhatsApp com sufixo dinâmico contextual do Dplayer.
 */
export const WHATSAPP_PHONE = "5562982658713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=dplayer";

export const DPLAYER_CODE = "98653";

export function whatsappUrl(keyword: string = "Dplayer"): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
