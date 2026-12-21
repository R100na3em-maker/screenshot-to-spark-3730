import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";
import { container } from "./ui-classes";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-ink text-primary-foreground">
      <div className={`${container} flex h-20 items-center justify-between`}>
        <Link to="/" onClick={() => setOpen(false)} aria-label="LINQO home">
          <Logo className="-ml-1 h-16" priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm font-medium text-primary-foreground/70 transition hover:text-primary-foreground data-[status=active]:text-primary-foreground"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={whatsappUrl(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition hover:bg-brand/90"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-primary-foreground/20 md:hidden"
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
                {l.label}
              </Link>
            ))}
            <a
              href={whatsappUrl(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground"
            >
              <WhatsAppIcon className="size-4" /> Chat on WhatsApp
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
