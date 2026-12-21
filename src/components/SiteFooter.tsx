import { Link } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { navLinks, site } from "@/data/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { InstagramLink } from "./InstagramLink";
import { Logo } from "./Logo";
import { container } from "./ui-classes";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-primary-foreground">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div>
          <Logo className="-ml-1 h-16" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/65">
            {site.tagline} Custom 3D-printed NFC displays and stands for businesses.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/50">
            Explore
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-primary-foreground/80 transition hover:text-primary-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/50">
            Designs
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to="/products"
                  search={{ category: c.id }}
                  className="text-primary-foreground/80 transition hover:text-primary-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/50">
            Connect
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li>
              <a
                href={whatsappUrl(generalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-brand"
              >
                <WhatsAppIcon /> {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <InstagramLink />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className={`${container} py-6 text-xs text-primary-foreground/50`}>
          © {new Date().getFullYear()} LINQO. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
