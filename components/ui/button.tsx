import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-fg text-ink hover:bg-accent",
  outline: "border border-line text-fg hover:border-accent hover:text-accent",
  ghost: "text-fg hover:text-accent",
};

type Variant = keyof typeof styles;
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cn(base, styles[variant], className)} {...props} />;
}

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cn(base, styles[variant], className)} {...props} />;
}
