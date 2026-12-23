import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { useLocale } from "@/lib/locale";
import { WhatsAppIcon } from "./Icons";
import { btnBrand, container } from "./ui-classes";

export function ContactBand() {
  const { t } = useLocale();
  return (
    <section className="bg-hero text-primary-foreground">
      <div className={`${container} flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between md:py-20`}>
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
            {t("contactTitle")}
          </h2>
          <p className="mt-3 text-primary-foreground/70">
            {t("contactText")}
          </p>
        </div>
        <a href={whatsappUrl(generalMessage)} target="_blank" rel="noopener noreferrer" className={btnBrand}>
          <WhatsAppIcon /> {t("chatWhatsApp")}
        </a>
      </div>
    </section>
  );
}
