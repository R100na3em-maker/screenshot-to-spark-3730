import { site } from "@/data/site";

export function productMessage(productName: string): string {
  return `Hello LINQO, I'm interested in ${productName}. I'd like to customize it with my business logo.`;
}

export const generalMessage = "Hello LINQO, I'd like to know more about your custom NFC displays.";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productWhatsappUrl(productName: string): string {
  return whatsappUrl(productMessage(productName));
}
