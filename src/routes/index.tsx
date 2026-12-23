import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactBand } from "@/components/ContactBand";
import { ArrowIcon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { btnBrand, btnOnDark, btnOutline, container, eyebrow } from "@/components/ui-classes";
import cover from "@/assets/linqo-stand-cover.webp.asset.json";
import { categories, products } from "@/data/products";
import { useLocale } from "@/lib/locale";

const title = "LINQO — Custom 3D-Printed NFC Displays & Stands";
const description =
  "Smart Connections. Smart Designs. LINQO creates custom NFC menu stands, Google review stands, social media displays and QR stands with your logo and colors.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  {
    title: "Tap to connect",
    text: "NFC built into every display, so a customer's phone opens your menu, reviews or profiles in a single tap.",
  },
  {
    title: "3D-printed to order",
    text: "From clean counter stands to sculptural shapes, each piece is designed and printed around your idea.",
  },
  {
    title: "Unmistakably yours",
    text: "Your logo, your colors, your link. Every design is customized to carry your brand.",
  },
];

function Index() {
  const featured = products.slice(0, 4);
  const { t, categoryName } = useLocale();
  return (
    <>
      <section className="relative overflow-hidden bg-hero text-primary-foreground">
        <span aria-hidden="true" className="hero-rings absolute -right-40 -top-40 size-[44rem] md:-right-24" />
        <div className={`${container} relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16`}>
          <div className="min-w-0">
            <p className="rise text-xs font-semibold uppercase tracking-[0.28em] text-primary-foreground/60">
              Custom NFC displays
            </p>
            <h1 className="rise rise-1 mt-5 font-display text-[2rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-4xl lg:text-[2.75rem] xl:text-[3.25rem]">
              {t("homeHero")}
              <br />
              <span className="text-brand-bright">{t("homeHeroSecond")}</span>
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">
              {t("homeIntro")}
            </p>
            <div className="rise rise-3 mt-10 flex flex-wrap gap-4">
              <Link to="/products" className={btnBrand}>
                {t("explore")} <ArrowIcon />
              </Link>
              <Link to="/contact" className={btnOnDark}>
                {t("contact")}
              </Link>
            </div>
          </div>
          <div className="rise rise-2 mx-auto w-full max-w-sm lg:max-w-md">
            <div className="overflow-hidden rounded-[2rem] border border-primary-foreground/15 shadow-elegant">
              <img
                src={cover.url}
                alt="Navy LINQO stand carrying the LINQO logo, Instagram and Google tiles and two QR codes, on a wooden desk"
                width={1200}
                height={1600}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${container} py-20 md:py-28`}>
        <div className="grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="border-t border-border pt-6">
              <p className="font-display text-sm font-bold text-brand">0{i + 1}</p>
              <h2 className="mt-3 font-display text-2xl font-bold">{[t("tapConnect"), t("printedToOrder"), t("yours")][i]}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{[t("tapText"), t("printedText"), t("yoursText")][i]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={eyebrow}>{t("featured")}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">
                {t("madeToTap")}
              </h2>
            </div>
            <Link to="/products" className={btnOutline}>
              {t("viewAll")} <ArrowIcon />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-20 md:py-28`}>
        <p className={eyebrow}>{t("collections")}</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold md:text-5xl">
          {t("collectionHeading")}
        </h2>
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to="/products"
                search={{ category: c.id }}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 transition hover:pl-2"
              >
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold md:text-2xl">{categoryName(c.id, c.name)}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{c.blurb}</span>
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}
