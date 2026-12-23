import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { useLocale } from "@/lib/locale";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";
import { container } from "./ui-classes";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();
  const switchLanguage = () => setLocale(locale === "en" ? "ar" : "en");
  const navLabels: Record<string, string> = {
    "/": t("home"),
    "/products": t("designs"),
    "/about": t("about"),
    "/contact": t("contact"),
  };

  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-ink text-primary-foreground">
      <div className={`${container} flex h-20 items-center justify-between gap-3`}>
        <Link to="/" onClick={() => setOpen(false)} aria-label="LINQO home">
          <Logo className="-ml-1 h-16" priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm font-medium text-primary-foreground/70 transition hover:text-primary-foreground data-[status=active]:text-primary-foreground"
            >
              {navLabels[l.to] ?? l.label}
            </Link>
          ))}
          <button type="button" onClick={switchLanguage} className="rounded-full border border-primary-foreground/25 px-3 py-2 text-xs font-bold hover:bg-primary-foreground/10" aria-label="Switch language">
            {locale === "en" ? "العربية" : "English"}
          </button>
          <a
            href={whatsappUrl(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition hover:bg-brand/90"
          >
            <WhatsAppIcon className="size-4" /> {t("whatsapp")}
          </a>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" onClick={switchLanguage} className="rounded-full border border-primary-foreground/25 px-3 py-2 text-xs font-bold" aria-label="Switch language">
            {locale === "en" ? "عربي" : "EN"}
          </button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-primary-foreground/20"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-primary-foreground/10 md:hidden">
          <div className={`${container} flex flex-col gap-1 py-4`}>
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-primary-foreground/80 data-[status=active]:bg-primary-foreground/10 data-[status=active]:text-primary-foreground"
              >
                {navLabels[l.to] ?? l.label}
              </Link>
            ))}
            <a
              href={whatsappUrl(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground"
            >
              <WhatsAppIcon className="size-4" /> {t("chatWhatsApp")}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
