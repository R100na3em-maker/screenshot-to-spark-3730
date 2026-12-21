// Shared button looks for links that act as buttons.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const btnBrand = `${base} bg-brand text-brand-foreground shadow-brand hover:-translate-y-0.5 hover:bg-brand/90`;
export const btnNavy = `${base} bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-primary/90`;
export const btnOnDark = `${base} border border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10`;
export const btnOutline = `${base} border border-border bg-card text-foreground hover:border-primary`;
export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
export const eyebrow = "text-xs font-semibold uppercase tracking-[0.28em] text-brand";
