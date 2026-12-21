// All product content lives in this file. To change a product, edit its entry below.
// To change a photo: upload the new one, then point `image` at it and update `imageAlt`.
// Products without an `image` show a clearly labelled "photo coming soon" placeholder.

import photo1 from "@/assets/products/nfc-app-display-stand.webp.asset.json";
import photo2 from "@/assets/products/google-review-3d-nfc-display.webp.asset.json";
import photo3 from "@/assets/products/restaurant-nfc-review-stand.webp.asset.json";
import photo4 from "@/assets/products/nfc-menu-stand.webp.asset.json";
import photo5 from "@/assets/products/customizable-nfc-qr-stand.webp.asset.json";
import photo6 from "@/assets/products/pizza-slice-nfc-menu-stand.webp.asset.json";
import photo7 from "@/assets/products/luna-nfc-display-stand.webp.asset.json";
import photo8 from "@/assets/products/3-in-1-social-media-nfc-stand.webp.asset.json";

export type CategoryId = "nfc-menu" | "google-review" | "social-media" | "qr-wifi" | "custom-3d";

export type Category = { id: CategoryId; name: string; blurb: string };

export const categories: Category[] = [
  {
    id: "nfc-menu",
    name: "NFC Menu Stands",
    blurb: "Table displays that open your menu with a single tap.",
  },
  {
    id: "google-review",
    name: "Google Review Stands",
    blurb: "Make leaving a Google review as easy as tapping a phone.",
  },
  {
    id: "social-media",
    name: "Social Media NFC Stands",
    blurb: "Send customers straight to your profiles and apps.",
  },
  {
    id: "qr-wifi",
    name: "QR & Wi-Fi Displays",
    blurb: "Scan-or-tap displays for links, Wi-Fi access and more.",
  },
  {
    id: "custom-3d",
    name: "Custom 3D Designs",
    blurb: "One-of-a-kind shapes designed around your brand.",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  summary: string;
  description: string;
  customization: string[];
  image?: string;
  imageAlt?: string;
};

export const products: Product[] = [
  {
    slug: "nfc-app-display-stand",
    name: "NFC App Display Stand",
    category: "social-media",
    summary: "A counter display that sends customers to your app with one tap.",
    description:
      "A clean 3D-printed stand built around a single action: tap a phone and land on your app. It sits on a counter or reception desk and turns a passing glance into a direct visit, with no typing or searching.",
    customization: [
      "Your business logo on the display",
      "Colors matched to your brand",
      "NFC programmed to the link you choose",
      "Optional QR code alongside the NFC tap point",
    ],
    image: photo1.url,
    imageAlt: "Cream NFC display stand with a barbershop logo, four social app tiles and four NFC tap discs",
  },
  {
    slug: "google-review-3d-nfc-display",
    name: "Google Review 3D NFC Display",
    category: "google-review",
    summary: "A dimensional review display that opens your Google review page instantly.",
    description:
      "A 3D-printed display made to invite reviews at the right moment. Customers tap their phone and your Google review page opens, ready for a rating. It gives your review request a permanent, well-designed place on the counter.",
    customization: [
      "Your business logo on the display",
      "Colors matched to your brand",
      "NFC programmed to your Google review link",
      "Optional QR code for phones without NFC",
    ],
    image: photo2.url,
    imageAlt: "3D Google review display with a multicolor ring, NFC tap point and five stars on a black base",
  },
  {
    slug: "restaurant-nfc-review-stand",
    name: "Restaurant NFC Review Stand",
    category: "google-review",
    summary: "A table-ready stand that turns happy diners into reviews.",
    description:
      "Designed for restaurants and cafés, this stand sits on the table or beside the till and lets guests leave a review with a tap before they go. It keeps the request friendly, visible and effortless.",
    customization: [
      "Your restaurant logo on the stand",
      "Colors matched to your interior and brand",
      "NFC programmed to your review link",
      "Optional QR code for phones without NFC",
    ],
    image: photo3.url,
    imageAlt: "White restaurant review stand with a purple fork and knife emblem, five stars and a tap to review NFC point",
  },
  {
    slug: "nfc-menu-stand",
    name: "NFC Menu Stand",
    category: "nfc-menu",
    summary: "Your full menu, opened with a tap at the table.",
    description:
      "A 3D-printed menu stand that replaces printed menus with a single tap. Guests hold their phone to the stand and your digital menu opens. Update the menu online any time and the stand keeps pointing to the latest version.",
    customization: [
      "Your restaurant logo on the stand",
      "Colors matched to your brand",
      "NFC programmed to your menu link",
      "Optional QR code alongside the NFC tap point",
    ],
    image: photo4.url,
    imageAlt: "Round black NFC menu stand with gold cocktail artwork and a tap for menu prompt",
  },
  {
    slug: "customizable-nfc-qr-stand",
    name: "Customizable NFC QR Stand",
    category: "qr-wifi",
    summary: "One stand, two ways in: tap with NFC or scan the QR code.",
    description:
      "A versatile stand that pairs an NFC tap point with a QR code, so every phone can reach your link. Use it for a menu, a booking page, Wi-Fi access, a profile or any destination you choose.",
    customization: [
      "Your business logo on the stand",
      "Colors matched to your brand",
      "NFC and QR code set to the link you choose",
      "Your own wording on the display",
    ],
    image: photo5.url,
    imageAlt: "Beige arched stand with raised social media icons beside matching QR codes",
  },
  {
    slug: "pizza-slice-nfc-menu-stand",
    name: "Pizza Slice NFC Menu Stand",
    category: "nfc-menu",
    summary: "A playful pizza-slice shaped stand that opens your menu.",
    description:
      "A menu stand with character. Shaped like a pizza slice and 3D-printed to stand on the table, it opens your digital menu with a tap and becomes part of the restaurant's personality rather than just another sign.",
    customization: [
      "Your restaurant logo on the stand",
      "Colors matched to your brand",
      "NFC programmed to your menu link",
      "Optional QR code for phones without NFC",
    ],
    image: photo6.url,
    imageAlt: "White arched stand with pizza artwork, two app tiles and two NFC discs on a restaurant counter",
  },
  {
    slug: "luna-nfc-display-stand",
    name: "Luna NFC Display Stand",
    category: "custom-3d",
    summary: "A sculptural signature design for brands that want to stand out.",
    description:
      "Luna is a statement piece from the LINQO design line: a sculptural 3D-printed NFC display made to be noticed. Program it to any link and let it hold a place of its own on your counter, desk or display shelf.",
    customization: [
      "Your business logo on the display",
      "Colors matched to your brand",
      "NFC programmed to the link you choose",
      "Optional QR code alongside the NFC tap point",
    ],
    image: photo7.url,
    imageAlt: "Navy NFC card with gold lettering standing in a dark crescent dock on a desk",
  },
  {
    slug: "3-in-1-social-media-nfc-stand",
    name: "3-in-1 Social Media NFC Stand",
    category: "social-media",
    summary: "Three tap points for three of your social profiles on a single stand.",
    description:
      "One stand, three destinations. Each tap point opens a different social profile, so customers can follow you wherever they prefer. A tidy way to grow every channel from the same spot on your counter.",
    customization: [
      "Your business logo on the stand",
      "Colors matched to your brand",
      "Your choice of three profiles or links",
      "Optional QR codes for phones without NFC",
    ],
    image: photo8.url,
    imageAlt: "Dark stand holding a printed card above three round tap points for phone, Instagram and Facebook",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === "string" && categories.some((c) => c.id === value);
}
