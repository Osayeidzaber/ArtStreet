import type { ReactNode } from "react";
import { Heading } from "@/components/heading";
import { cn } from "@/lib/utils";

export function Section({
  id,
  label,
  title,
  children,
  className,
}: {
  id?: string;
  label?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36", className)}>
      {title ? <Heading label={label}>{title}</Heading> : label && <p className="label mb-14">{label}</p>}
      {children}
    </section>
  );
}
