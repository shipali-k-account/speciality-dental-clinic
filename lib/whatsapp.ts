export function whatsAppHref(text: string) {
  return `/api/whatsapp?text=${encodeURIComponent(text)}`;
}
