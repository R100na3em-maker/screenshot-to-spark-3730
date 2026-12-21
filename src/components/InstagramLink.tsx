import { site } from "@/data/site";
import { InstagramIcon } from "./Icons";

// Shows the Instagram link once site.instagramUrl is filled in; until then a plain note.
export function InstagramLink({ className = "" }: { className?: string }) {
  if (!site.instagramUrl) {
    return (
      <span className={`inline-flex items-center gap-2 opacity-70 ${className}`}>
        <InstagramIcon /> Instagram link coming soon
      </span>
    );
  }
  return (
    <a
      href={site.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 transition hover:text-brand ${className}`}
    >
      <InstagramIcon /> {site.instagramHandle}
    </a>
  );
}
