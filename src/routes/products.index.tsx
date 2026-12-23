import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactBand } from "@/components/ContactBand";
import { ProductCard } from "@/components/ProductCard";
import { container, eyebrow } from "@/components/ui-classes";
import { categories, isCategoryId, products } from "@/data/products";
import { useLocale } from "@/lib/locale";

const title = "Designs — NFC Stands, Review Displays & QR Stands | LINQO";
const description =
  "Browse LINQO's catalog of custom NFC menu stands, Google review stands, social media NFC stands, QR & Wi-Fi displays and custom 3D designs.";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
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
  component: ProductsPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const chipOn = "border-primary bg-primary text-primary-foreground";
const chipOff = "border-border bg-card text-foreground hover:border-primary";

function ProductsPage() {
  const { category } = Route.useSearch();
  const { locale, t, categoryName } = useLocale();
  const active = isCategoryId(category) ? category : undefined;
  const shown = active ? products.filter((p) => p.category === active) : products;

  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className={`${container} py-16 md:py-24`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-bright">{t("catalog")}</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-6xl">
            {t("ourDesigns")}
          </h1>
          <p className="mt-4 max-w-xl text-primary-foreground/70">
            {locale === "ar" ? "يمكن تخصيص كل تصميم بشعارك وألوان علامتك التجارية. اختر التصميم المناسب وتواصل معنا لتنفيذه." : "Every design can be customized with your logo and brand colors. Pick one you like and message us to make it yours."}
          </p>
        </div>
      </section>

      <section className={`${container} py-12 md:py-16`}>
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          <Link to="/products" search={{}} className={`${chip} ${active ? chipOff : chipOn}`} aria-current={active ? undefined : "page"}>
            {t("allDesigns")}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/products"
              search={{ category: c.id }}
              className={`${chip} ${active === c.id ? chipOn : chipOff}`}
              aria-current={active === c.id ? "page" : undefined}
            >
              {categoryName(c.id, c.name)}
            </Link>
          ))}
        </nav>

        <p className={`${eyebrow} mt-10`}>
          {shown.length} {shown.length === 1 ? t("design") : t("designsCount")}
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
