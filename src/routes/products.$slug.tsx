import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { btnBrand, btnNavy, container, eyebrow } from "@/components/ui-classes";
import { getCategory, getProduct, products } from "@/data/products";
import { productWhatsappUrl } from "@/lib/whatsapp";
import { useLocale } from "@/lib/locale";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Design not found | LINQO" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const title = `${product.name} | LINQO`;
    return {
      meta: [
        { title },
        { name: "description", content: product.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: product.summary },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <section className={`${container} py-28 text-center`}>
      <h1 className="font-display text-4xl font-extrabold">Design not found</h1>
      <p className="mt-3 text-muted-foreground">This design doesn't exist or has been renamed.</p>
      <Link to="/products" className={`${btnNavy} mt-8`}>
        Browse all designs
      </Link>
    </section>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className={`${container} py-28 text-center`}>
      <h1 className="font-display text-4xl font-extrabold">This design didn't load</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Link to="/products" className={`${btnNavy} mt-8`}>
        Browse all designs
      </Link>
    </section>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { locale, t, categoryName, productName, productSummary } = useLocale();
  const category = getCategory(product.category);
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  return (
    <>
      <section className={`${container} py-10 md:py-16`}>
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/products" className="transition hover:text-foreground">
            {t("designs")}
          </Link>
          {category ? (
            <>
              <span className="mx-2">/</span>
              <Link to="/products" search={{ category: category.id }} className="transition hover:text-foreground">
                {categoryName(category.id, category.name)}
              </Link>
            </>
          ) : null}
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery key={product.slug} product={product} />
          </div>

          <div className="min-w-0">
            {category ? <p className={eyebrow}>{categoryName(category.id, category.name)}</p> : null}
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight wrap-break-word md:text-5xl">
              {productName(product.slug, product.name)}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{locale === "ar" ? productSummary(product.slug, product.description) : product.description}</p>
            <p className="mt-5 font-display text-2xl font-extrabold text-foreground" dir="ltr">
              {product.priceEGP === null
                ? t("priceOnRequest")
                : new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
                    style: "currency",
                    currency: "EGP",
                    maximumFractionDigits: 0,
                  }).format(product.priceEGP)}
            </p>

            <a
              href={productWhatsappUrl(productName(product.slug, product.name))}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnBrand} mt-8 w-full px-8 py-4 text-base uppercase tracking-[0.16em] sm:w-auto`}
            >
              <WhatsAppIcon /> {t("getDesign")}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              {locale === "ar" ? "سيتم فتح واتساب برسالة عن هذا المنتج، جاهزة للإرسال." : "Opens WhatsApp with a message about this design, ready to send."}
            </p>

            <div className="mt-12 border-t border-border pt-8">
              <h2 className="font-display text-xl font-bold">{t("designDetails")}</h2>
              <ul className="mt-5 space-y-3">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 text-foreground">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-border pt-8">
              <h2 className="font-display text-xl font-bold">{t("customization")}</h2>
              <ul className="mt-5 space-y-3">
                {product.customization.map((c) => (
                  <li key={c} className="flex gap-3 text-foreground">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-3xl bg-secondary p-6 md:p-8">
              <h2 className="font-display text-xl font-bold">{t("logoColors")}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Every LINQO design is made to order for your business. Send us your logo and brand
                colors on WhatsApp and we'll tailor this design to match your identity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className={container}>
          <h2 className="font-display text-2xl font-extrabold md:text-4xl">{t("moreDesigns")}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
