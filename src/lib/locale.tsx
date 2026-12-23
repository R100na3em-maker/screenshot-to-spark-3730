import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "en" | "ar";

const messages = {
  en: {
    home: "Home", designs: "Designs", about: "About", contact: "Contact",
    chatWhatsApp: "Chat on WhatsApp", explore: "Explore Designs", viewAll: "View all designs",
    catalog: "Catalog", ourDesigns: "Our designs", allDesigns: "All designs",
    design: "design", designsCount: "designs", viewDesign: "View design",
    priceOnRequest: "Price on request", featured: "Featured designs",
    collections: "Collections", madeToTap: "Displays made to be tapped",
    collectionHeading: "A display for every way you connect",
    contactTitle: "Have a design in mind?",
    contactText: "Send us your logo and brand colors on WhatsApp and tell us which design caught your eye.",
    customNfc: "Custom NFC displays and stands for businesses.",
    exploreFooter: "Explore", connect: "Connect", whatsapp: "WhatsApp",
    getDesign: "Get this design", designDetails: "Design details",
    customization: "Customization options", moreDesigns: "More designs",
    logoColors: "Your logo, your colors",
    homeHero: "Smart Connections.", homeHeroSecond: "Smart Designs.",
    homeIntro: "LINQO creates custom 3D-printed NFC displays, acrylic stands and QR stands that connect your customers to your menu, reviews and social profiles — designed around your brand.",
    tapConnect: "Tap to connect", printedToOrder: "3D-printed to order", yours: "Unmistakably yours",
    tapText: "NFC built into every display, so a customer's phone opens your menu, reviews or profiles in a single tap.",
    printedText: "From clean counter stands to sculptural shapes, each piece is designed and printed around your idea.",
    yoursText: "Your logo, your colors, your link. Every design is customized to carry your brand.",
    priceLabel: "Price", allRights: "All rights reserved.",
  },
  ar: {
    home: "الرئيسية", designs: "المنتجات", about: "من نحن", contact: "تواصل معنا",
    chatWhatsApp: "تواصل عبر واتساب", explore: "استكشف المنتجات", viewAll: "عرض كل المنتجات",
    catalog: "الكتالوج", ourDesigns: "تصميماتنا", allDesigns: "كل التصميمات",
    design: "منتج", designsCount: "منتجات", viewDesign: "عرض المنتج",
    priceOnRequest: "السعر عند التواصل", featured: "منتجات مميزة",
    collections: "المجموعات", madeToTap: "ستاندات ذكية بلمسة واحدة",
    collectionHeading: "تصميم يناسب كل طريقة للتواصل",
    contactTitle: "عندك فكرة لتصميم؟",
    contactText: "ابعتلنا شعارك وألوان هويتك على واتساب، وقولنا أنهي تصميم عجبك.",
    customNfc: "ستاندات وشاشات NFC مخصصة للشركات والأنشطة التجارية.",
    exploreFooter: "استكشف", connect: "تواصل معنا", whatsapp: "واتساب",
    getDesign: "اطلب التصميم", designDetails: "تفاصيل التصميم",
    customization: "خيارات التخصيص", moreDesigns: "تصميمات أخرى",
    logoColors: "شعارك وألوانك",
    homeHero: "تواصل أذكى.", homeHeroSecond: "تصميمات أذكى.",
    homeIntro: "تصمم LINQO ستاندات NFC مطبوعة بتقنية ثلاثية الأبعاد، وستاندات أكريليك وQR تربط عملاءك بالمنيو والتقييمات وحسابات التواصل الاجتماعي، بتصميم يناسب هوية نشاطك.",
    tapConnect: "لمسة واحدة للتواصل", printedToOrder: "طباعة ثلاثية الأبعاد حسب الطلب", yours: "تصميم يعبر عن هويتك",
    tapText: "تقنية NFC مدمجة في كل ستاند، ليفتح هاتف العميل المنيو أو التقييمات أو حساباتك بلمسة واحدة.",
    printedText: "من ستاندات الكاونتر البسيطة إلى الأشكال المميزة، نصمم ونطبع كل قطعة حسب فكرتك.",
    yoursText: "شعارك وألوانك ورابطك. كل تصميم مخصص ليعبر عن علامتك التجارية.",
    priceLabel: "السعر", allRights: "جميع الحقوق محفوظة.",
  },
} as const;

const categoryNames: Record<string, { en: string; ar: string }> = {
  "nfc-menu": { en: "NFC Menu Stands", ar: "ستاندات منيو NFC" },
  "google-review": { en: "Google Review Stands", ar: "ستاندات تقييم جوجل" },
  "social-media": { en: "Social Media NFC Stands", ar: "ستاندات NFC للسوشيال ميديا" },
  "qr-wifi": { en: "QR & Wi-Fi Displays", ar: "ستاندات QR وواي فاي" },
  "custom-3d": { en: "Custom 3D Designs", ar: "تصميمات ثلاثية الأبعاد مخصصة" },
};

const productCopy: Record<string, { name: string; summary: string }> = {
  "nfc-app-display-stand": { name: "ستاند عرض التطبيقات NFC", summary: "ستاند للكاونتر يحمل شعارك وأيقونات تطبيقاتك مع نقطة لمس لكل رابط." },
  "google-review-3d-nfc-display": { name: "ستاند تقييم جوجل ثلاثي الأبعاد NFC", summary: "ستاند مكتبي متعدد الألوان يفتح صفحة تقييمك على جوجل بلمسة." },
  "restaurant-nfc-review-stand": { name: "ستاند تقييم NFC للمطاعم", summary: "لوحة طاولة أنيقة بمقاس A6 تساعد عملاءك على ترك تقييم بلمسة." },
  "nfc-menu-stand": { name: "ستاند منيو NFC", summary: "ستاند طاولة دائري يفتح المنيو الرقمي بلمسة." },
  "customizable-nfc-qr-stand": { name: "ستاند NFC وQR قابل للتخصيص", summary: "ستاند كاونتر مائل بنقطة لمس ورمز QR بارز لأي رابط." },
  "pizza-slice-nfc-menu-stand": { name: "ستاند منيو NFC بتصميم قطعة بيتزا", summary: "ستاند طاولة بتصميم بيتزا ونقطتي لمس للمنيو والواي فاي." },
  "luna-nfc-display-stand": { name: "ستاند لونا NFC", summary: "ستاند أنيق بأيقونات لمس قابلة للتبديل ومساحة للشعار وحامل للكروت." },
  "3-in-1-social-media-nfc-stand": { name: "ستاند سوشيال ميديا NFC ثلاثة في واحد", summary: "ثلاث نقاط لمس لثلاثة حسابات تواصل اجتماعي في ستاند واحد." },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof typeof messages.en) => string;
  categoryName: (id: string, fallback: string) => string;
  productName: (slug: string, fallback: string) => string;
  productSummary: (slug: string, fallback: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("linqo-locale");
    if (saved === "ar" || saved === "en") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("linqo-locale", locale);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale: setLocaleState,
    t: (key) => messages[locale][key],
    categoryName: (id, fallback) => categoryNames[id]?.[locale] ?? fallback,
    productName: (slug, fallback) => locale === "ar" ? productCopy[slug]?.name ?? fallback : fallback,
    productSummary: (slug, fallback) => locale === "ar" ? productCopy[slug]?.summary ?? fallback : fallback,
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside LocaleProvider");
  return value;
}
