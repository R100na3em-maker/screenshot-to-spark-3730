import logo from "@/assets/linqo-logo.png.asset.json";

// The original LINQO logo (navy background removed so it sits on the site's navy surfaces).
export function Logo({ className = "h-12", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={logo.url}
      alt="LINQO"
      width={800}
      height={467}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`w-auto ${className}`}
    />
  );
}
