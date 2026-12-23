import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactBand } from "@/components/ContactBand";
import { ArrowIcon } from "@/components/Icons";
import { btnNavy, container, eyebrow } from "@/components/ui-classes";
import { useLocale } from "@/lib/locale";

const title = "About LINQO — Creative NFC & Custom Display Solutions";
const description =
  "LINQO is a brand specializing in creative NFC and custom display solutions for businesses: 3D-printed stands, acrylic displays and QR stands made around your brand.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const makes = [
  "Custom 3D-printed NFC displays",
  "Acrylic stands",
  "QR stands",
  "Restaurant menu displays",
  "Google review stands",
  "Social media displays",
];

function AboutPage() {
  const { locale } = useLocale();
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className={`${container} py-16 md:py-28`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-bright">{locale === "ar" ? "عن LINQO" : "About LINQO"}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
            {locale === "ar" ? "حلول NFC مبتكرة وستاندات مخصصة للشركات." : "Creative NFC and custom display solutions for businesses."}
          </h1>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28`}>
        <div>
          <p className={eyebrow}>{locale === "ar" ? "من نحن" : "Who we are"}</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">
            {locale === "ar" ? "نحوّل اللمسة إلى وسيلة تواصل." : "We turn a tap into a connection."}
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            LINQO is a brand specializing in creative NFC and custom display solutions. We design
            and 3D-print displays that sit on a counter, table or desk and link the people in front
            of them to what matters to your business — your menu, your reviews, your social profiles
            or any link you choose.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Each piece is customized: your logo, your colors and the shape that suits your space.
            The result is a display that works as a tool and looks like part of your brand.
          </p>
          <Link to="/products" className={`${btnNavy} mt-8`}>
            {locale === "ar" ? "استكشف التصميمات" : "Explore Designs"} <ArrowIcon />
          </Link>
        </div>
        <div>
          <p className={eyebrow}>{locale === "ar" ? "ماذا نصنع" : "What we make"}</p>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {makes.map((m, i) => (
              <li key={m} className="flex items-baseline gap-5 py-5">
                <span className="font-display text-sm font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg font-bold">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
