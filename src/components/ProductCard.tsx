import { Link } from "@tanstack/react-router";
import { getCategory, type Product } from "@/data/products";
import { ArrowIcon } from "./Icons";
import { ProductImage } from "./ProductImage";
import { useLocale } from "@/lib/locale";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const { locale, t, categoryName, productName, productSummary } = useLocale();
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition duration-500 hover:-translate-y-1 hover:shadow-elegant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="aspect-square overflow-hidden">
        <div className="size-full transition duration-700 group-hover:scale-105">
          <ProductImage product={product} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {category ? (
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brand">
            {categoryName(category.id, category.name)}
          </p>
        ) : null}
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-foreground">
          {productName(product.slug, product.name)}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {productSummary(product.slug, product.summary)}
        </p>
        <p className="mt-4 font-display text-lg font-bold text-foreground" dir="ltr">
          {product.priceEGP === null
            ? t("priceOnRequest")
            : new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
                style: "currency",
                currency: "EGP",
                maximumFractionDigits: 0,
              }).format(product.priceEGP)}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
          {t("viewDesign")}
          <ArrowIcon className="size-4 transition duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
