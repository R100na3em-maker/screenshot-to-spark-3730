import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/Icons";
import { InstagramLink } from "@/components/InstagramLink";
import { btnBrand, container, eyebrow } from "@/components/ui-classes";
import { site } from "@/data/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { useLocale } from "@/lib/locale";

const title = "Contact LINQO — Chat with Us on WhatsApp";
const description =
  "Get in touch with LINQO on WhatsApp to customize an NFC display, review stand or QR stand with your business logo and colors.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  const { locale, t } = useLocale();
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className={`${container} py-16 md:py-28`}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-bright">{t("contact")}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
            {locale === "ar" ? "خلينا نصمم الستاند الخاص بك." : "Let’s design your display."}
          </h1>
          <p className="mt-5 max-w-xl text-primary-foreground/70">
            The fastest way to reach us is WhatsApp. Tell us which design you like and share your
            logo — we'll take it from there.
          </p>
        </div>
      </section>

      <section className={`${container} grid gap-6 py-16 md:grid-cols-2 md:py-24`}>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-10">
          <p className={eyebrow}>WhatsApp</p>
          <p className="mt-4 font-display text-3xl font-extrabold">{site.whatsappDisplay}</p>
          <p className="mt-3 text-muted-foreground">{locale === "ar" ? "راسلنا لطرح سؤال أو لبدء تصميم مخصص." : "Message us to ask a question or start a custom design."}</p>
          <a href={whatsappUrl(generalMessage)} target="_blank" rel="noopener noreferrer" className={`${btnBrand} mt-8`}>
            <WhatsAppIcon /> {t("chatWhatsApp")}
          </a>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card md:p-10">
          <p className={eyebrow}>Instagram</p>
          <p className="mt-4 font-display text-3xl font-extrabold">{locale === "ar" ? "تابع أعمالنا" : "Follow our work"}</p>
          <p className="mt-3 text-muted-foreground">{locale === "ar" ? "شاهد التصميمات الجديدة والقطع المخصصة التي نصنعها." : "See new designs and custom pieces as we make them."}</p>
          <InstagramLink className="mt-8 font-semibold text-foreground" />
        </div>
      </section>
    </>
  );
}
