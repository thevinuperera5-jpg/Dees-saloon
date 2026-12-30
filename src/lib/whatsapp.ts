/**
 * WhatsApp deep-link builder for booking sessions.
 * Full booking message formatting and validation will be implemented in Milestone 09.
 */
export interface WhatsAppLinkParams {
  phone: string;
  message: string;
}

export function buildWhatsAppUrl({ phone, message }: WhatsAppLinkParams): string {
  const sanitizedPhone = phone.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}
