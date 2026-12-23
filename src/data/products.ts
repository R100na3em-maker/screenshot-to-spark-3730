// All product content lives in this file. To change a product, edit its entry below.
// `photos` lists a product's pictures in order; the first one is the main picture.
// A product with no photos shows a clearly labelled "photo coming soon" placeholder.

import p1_1 from "@/assets/products/nfc-app-display-stand-1.webp.asset.json";
import p1_2 from "@/assets/products/nfc-app-display-stand-2.webp.asset.json";
import p2_1 from "@/assets/products/google-review-3d-nfc-display-1.webp.asset.json";
import p2_2 from "@/assets/products/google-review-3d-nfc-display-2.webp.asset.json";
import p3_1 from "@/assets/products/restaurant-nfc-review-stand-1.webp.asset.json";
import p3_2 from "@/assets/products/restaurant-nfc-review-stand-2.webp.asset.json";
import p3_3 from "@/assets/products/restaurant-nfc-review-stand-3.webp.asset.json";
import p4_1 from "@/assets/products/nfc-menu-stand-1.webp.asset.json";
import p4_2 from "@/assets/products/nfc-menu-stand-2.webp.asset.json";
import p4_3 from "@/assets/products/nfc-menu-stand-3.webp.asset.json";
import p5_1 from "@/assets/products/customizable-nfc-qr-stand-1.webp.asset.json";
import p5_2 from "@/assets/products/customizable-nfc-qr-stand-2.webp.asset.json";
import p5_3 from "@/assets/products/customizable-nfc-qr-stand-3.webp.asset.json";
import p6_1 from "@/assets/products/pizza-slice-nfc-menu-stand-1.webp.asset.json";
import p6_2 from "@/assets/products/pizza-slice-nfc-menu-stand-2.webp.asset.json";
import p7_1 from "@/assets/products/luna-nfc-display-stand-1.webp.asset.json";
import p7_2 from "@/assets/products/luna-nfc-display-stand-2.webp.asset.json";
import p8_1 from "@/assets/products/3-in-1-social-media-nfc-stand-1.webp.asset.json";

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

export type ProductPhoto = { src: string; alt: string };

export type Product = {
  slug: string;
  /** Retail price in Egyptian pounds. Null means the owner has not set a price yet. */
  priceEGP: number | null;
  name: string;
  category: CategoryId;
  summary: string;
  description: string;
  features: string[];
  customization: string[];
  photos: ProductPhoto[];
};

export const products: Product[] = [
  {
    slug: "nfc-app-display-stand",
    priceEGP: null,
    name: "NFC App Display Stand",
    category: "social-media",
    summary: "A counter stand with your logo, app icons and a tap point for each link.",
    description:
      "A compact desktop stand that shares your links with a tap. Your logo sits on the upright sign, an icon tile shows which app each tap point opens, and every round NFC disc in the base can lead somewhere different: a social page, a digital menu, your website, reviews, contact details or an online payment.",
    features: [
      "Upright sign for your business logo",
      "Icon tiles that show where each tap leads",
      "A separate NFC tap point for every link",
      "Icons can be swapped to suit your channels",
      "Compact size for counters, tables, events and trade fairs",
    ],
    customization: [
      "Your business logo on the sign",
      "Colors matched to your brand",
      "Your choice of app icons",
      "Each NFC tap point programmed to the link you choose",
    ],
    photos: [
      { src: p1_1.url, alt: "White arched NFC stand with a logo area, two app icon tiles and two NFC tap discs on a wooden counter" },
      { src: p1_2.url, alt: "The same NFC stand seen from further back on a restaurant counter" },
    ],
  },
  {
    slug: "google-review-3d-nfc-display",
    priceEGP: null,
    name: "Google Review 3D NFC Display",
    category: "google-review",
    summary: "A bold multicolor desktop display that opens your Google review page with a tap.",
    description:
      "A modern desktop display made to turn visits into Google reviews. The NFC tag is sealed inside the piece, so customers simply hold their phone near it and your review page opens. Printed in several colors as one solid display, it suits restaurants, shops, clinics, offices, beauty salons and reception desks.",
    features: [
      "Multicolor 3D-printed display with five raised stars",
      "NFC tag sealed inside the display, nothing to peel off",
      "Stable desktop base with a professional presence",
      "Arrives as one piece, ready to place on the counter",
    ],
    customization: [
      "Wording on the base in your language",
      "Colors matched to your brand",
      "NFC programmed to your Google review link",
      "Optional business name on the base",
    ],
    photos: [
      { src: p2_1.url, alt: "Multicolor ring-shaped Google review display with an NFC tap point and five stars on a black base" },
      { src: p2_2.url, alt: "The Google review display seen from the side on a wooden desk" },
    ],
  },
  {
    slug: "restaurant-nfc-review-stand",
    priceEGP: null,
    name: "Restaurant NFC Review Stand",
    category: "google-review",
    summary: "A clean A6 tabletop sign that gets a review with one tap.",
    description:
      "A clean, restaurant-sized tabletop stand that invites guests to leave a review with a single tap. The A6 sign is easy to read from across the table, the artwork sits flush with the surface for a smooth front, and the NFC tag is hidden behind the tap symbol.",
    features: [
      "A6 sign, 105 × 150 mm, readable from across a table",
      "Emblem, stars, tap symbol and text flush with the surface",
      "NFC tag hidden behind the tap symbol",
      "Sign and base join into one solid-looking piece",
      "Two-color finish; white with purple shown",
    ],
    customization: [
      "Your logo or an emblem that suits your venue",
      "Two colors of your choice",
      "Your own wording under the tap symbol",
      "NFC programmed to your review link",
    ],
    photos: [
      { src: p3_1.url, alt: "White A6 review stand with a purple fork and knife emblem, five stars and a tap to review symbol" },
      { src: p3_2.url, alt: "The review stand seen from the side, showing its base" },
      { src: p3_3.url, alt: "The review stand with a fast food emblem instead of the fork and knife" },
    ],
  },
  {
    slug: "nfc-menu-stand",
    priceEGP: null,
    name: "NFC Menu Stand",
    category: "nfc-menu",
    summary: "A round tabletop stand that opens your digital menu with a tap.",
    description:
      "A practical tabletop menu stand designed for real hospitality use in restaurants, bars and cafés. Guests tap their phone on the stand and your digital menu opens, with no app required. The round face carries your logo above a clear tap prompt and sits on a stable base.",
    features: [
      "Round face for your logo with a tap prompt",
      "NFC tag housed inside the stand",
      "Stable tabletop base",
      "Front section can be removed and replaced",
      "Black with gold details shown",
    ],
    customization: [
      "Your logo on the round face",
      "Colors matched to your brand",
      "Your own tap prompt wording",
      "NFC programmed to your menu link",
    ],
    photos: [
      { src: p4_1.url, alt: "Round black menu stand with gold cocktail artwork, a logo area and a tap for menu prompt" },
      { src: p4_2.url, alt: "The round face of the menu stand seen from above" },
      { src: p4_3.url, alt: "The back of the menu stand showing the covered NFC compartment" },
    ],
  },
  {
    slug: "customizable-nfc-qr-stand",
    priceEGP: null,
    name: "Customizable NFC QR Stand",
    category: "qr-wifi",
    summary: "An angled counter stand with a tap point and a raised QR code for any link.",
    description:
      "A counter stand for any small business. Customers tap their phone on the hidden NFC point or scan the QR code and land wherever you choose: your review page, a payment link, your Instagram, your Wi-Fi or your menu. The QR code is raised in a second color as part of the plate, so there is no paper or sticker to wear off.",
    features: [
      "Raised QR code in a second color, no paper or stickers",
      "NFC tag hidden behind the plate",
      "Face plate slides out, so it can be replaced when your link or offer changes",
      "Layouts with NFC and QR, QR only or NFC only",
      "Angled at 45° for easy tapping and scanning",
      "Stand about 156 × 101 × 93 mm, plate about 150 × 118 mm",
    ],
    customization: [
      "Your business name or logo on the plate",
      "Your link: reviews, payment, social profile, Wi-Fi or menu",
      "Your own wording, in your language",
      "Plate and lettering colors of your choice",
    ],
    photos: [
      { src: p5_1.url, alt: "Angled grey counter stand with gold lettering, a tap symbol and five stars" },
      { src: p5_2.url, alt: "White angled stand with a tap symbol on the left and a raised QR code on the right" },
      { src: p5_3.url, alt: "Two small angled stands, one for Wi-Fi access and one for reviews, each with a QR code" },
    ],
  },
  {
    slug: "pizza-slice-nfc-menu-stand",
    priceEGP: null,
    name: "Pizza Slice NFC Menu Stand",
    category: "nfc-menu",
    summary: "A pizza-slice table stand with tap points for your menu and Wi-Fi.",
    description:
      "A table stand with character for restaurants, pizzerias and cafés. The multicolor pizza slice stands on a base that carries your name, and two NFC tags are hidden inside: one can open your digital menu and the other can connect guests to your Wi-Fi.",
    features: [
      "Multicolor 3D-printed pizza slice on a lettered base",
      "Two hidden NFC tags, for example menu and Wi-Fi",
      "Weighted base that stays put, indoors or on outdoor tables",
      "Slice and base join into one sturdy piece",
    ],
    customization: [
      "Your restaurant name on the base",
      "A table number, MENU or WI-FI label",
      "Colors matched to your brand",
      "Each NFC tag programmed to the link you choose",
    ],
    photos: [
      { src: p6_1.url, alt: "Pizza slice shaped stand on a green base with space for a restaurant name, on a wooden table" },
      { src: p6_2.url, alt: "The pizza slice stand seen from the side" },
    ],
  },
  {
    slug: "luna-nfc-display-stand",
    priceEGP: null,
    name: "Luna NFC Display Stand",
    category: "custom-3d",
    summary: "A sleek display with swappable tap icons, a logo spot and a card holder.",
    description:
      "Luna is a sleek, modern NFC display that presents your contact details, social profiles and payment links in one place. Each round icon holds its own NFC tag and can be swapped whenever your links change, and the stand also keeps your business cards within reach. It suits small businesses, craft fairs, markets and desk setups.",
    features: [
      "Round icons, each with its own NFC tag",
      "Icons lift out and can be swapped at any time",
      "Wide choice of social and payment icons",
      "Round spot for your business logo",
      "Holder for your business cards",
      "Free space for a QR code or your own text",
    ],
    customization: [
      "Your business logo in the round frame",
      "Two colors of your choice",
      "Your choice of icons",
      "Each icon programmed to the link you choose",
    ],
    photos: [
      { src: p7_1.url, alt: "White and lilac Luna display stand with a round logo frame, a card holder and three round tap icons" },
      { src: p7_2.url, alt: "A set of round lilac tap icons for social and payment apps laid out beside the stand" },
    ],
  },
  {
    slug: "3-in-1-social-media-nfc-stand",
    priceEGP: null,
    name: "3-in-1 Social Media NFC Stand",
    category: "social-media",
    summary: "Three tap points for three of your social profiles on a single stand.",
    description:
      "One stand, three destinations. A round plate carries your logo, three icon tiles show which profile each tap opens, and three NFC tags sit in the base below them. The example shown is set up for TikTok, Instagram and Facebook.",
    features: [
      "Round plate for your business logo",
      "Three icon tiles with a tap point under each",
      "Three NFC tags built into the base",
      "Shown with TikTok, Instagram and Facebook",
    ],
    customization: [
      "Your business logo on the plate",
      "Colors matched to your brand",
      "Your choice of three profiles or links",
      "Each tap point programmed separately",
    ],
    photos: [
      { src: p8_1.url, alt: "Grey round stand with a logo area above TikTok, Instagram and Facebook icon tiles and three NFC tap points" },
    ],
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
