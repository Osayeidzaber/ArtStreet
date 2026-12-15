import { cn } from "@/lib/utils";

export function Logo({ className, size = "sm" }: { className?: string; size?: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)} aria-label="ArtStreet Studio">
      <span
        aria-hidden
        className={cn("font-display uppercase text-fg", lg ? "text-4xl tracking-[0.12em] sm:text-6xl md:text-7xl" : "text-sm tracking-[0.18em]")}
      >
        Artstreet
      </span>
      <span
        aria-hidden
        className={cn("uppercase text-muted", lg ? "mt-4 text-sm tracking-[1.2em] sm:text-base" : "mt-1 text-[0.5rem] tracking-[0.9em]")}
      >
        Studio
      </span>
    </span>
  );
}
