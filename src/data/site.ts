// Brand and contact details shown across the site. Edit here, nowhere else.
export const site = {
  name: "LINQO",
  tagline: "Smart Connections. Smart Designs.",
  description:
    "LINQO designs custom 3D-printed NFC displays, acrylic stands, QR stands, restaurant menu displays, Google review stands and social media displays for businesses.",
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsappNumber: "201034148384",
  whatsappDisplay: "+20 103 414 8384",
  // Full Instagram profile link. If left empty the site shows "Instagram link coming soon".
  instagramUrl: "https://www.instagram.com/linqoteck",
  instagramHandle: "@linqoteck",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Designs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
