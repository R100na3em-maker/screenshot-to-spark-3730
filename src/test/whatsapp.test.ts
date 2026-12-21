import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { productMessage, productWhatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp product enquiry", () => {
  it("pre-fills the message with the specific product name", () => {
    expect(productMessage("NFC Menu Stand")).toBe(
      "Hello LINQO, I'm interested in NFC Menu Stand. I'd like to customize it with my business logo.",
    );
  });

  it("opens a chat with LINQO's number for every product", () => {
    expect(products).toHaveLength(8);
    for (const p of products) {
      const url = new URL(productWhatsappUrl(p.name));
      expect(url.origin + url.pathname).toBe("https://wa.me/201034148384");
      expect(url.searchParams.get("text")).toContain(`interested in ${p.name}.`);
    }
  });
});
