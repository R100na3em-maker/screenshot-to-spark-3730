import type { Product } from "@/data/products";

// Shows one of the product photos set in src/data/products.ts (the first by default),
// otherwise a clearly labelled placeholder (never a made-up product picture).
export function ProductImage({
  product,
  index = 0,
  priority = false,
  className = "",
}: {
  product: Product;
  index?: number;
  priority?: boolean;
  className?: string;
}) {
  const photo = product.photos[index] ?? product.photos[0];
  if (photo) {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={1200}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`size-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${product.name} — photo coming soon`}
      className={`placeholder-tile relative flex size-full flex-col items-center justify-center overflow-hidden p-6 text-center text-primary-foreground ${className}`}
    >
      <span aria-hidden="true" className="nfc-rings absolute inset-0" />
      <span className="relative font-display text-lg font-bold tracking-[0.2em] opacity-90">
        LINQO
      </span>
      <span className="relative mt-3 rounded-full border border-primary-foreground/25 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground/80">
        Photo coming soon
      </span>
    </div>
  );
}
