import { useState } from "react";
import type { Product } from "@/data/products";
import { ProductImage } from "./ProductImage";

// Main product picture with a row of thumbnails to switch between the product's photos.
export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const { photos } = product;

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-[2rem] shadow-elegant">
        <ProductImage product={product} index={active} priority={active === 0} />
      </div>
      {photos.length > 1 ? (
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="More photos">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-pressed={i === active}
                className={`block aspect-square w-full overflow-hidden rounded-2xl border-2 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  i === active ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={photo.src}
                  alt=""
                  width={300}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
