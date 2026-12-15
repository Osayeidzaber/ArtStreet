"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import GlareHover from "@/components/reactbits/GlareHover";
import { cn } from "@/lib/utils";

type Pkg = { name: string; price: string; time: string; body: string; features: string[]; featured?: boolean };

export function PackageCards({ items }: { items: Pkg[] }) {
  return (
    <AnimatedContent distance={80} stagger={0.12} className="grid gap-4 lg:grid-cols-3">
      {items.map((p) => (
        <GlareHover
          key={p.name}
          width="100%"
          height="100%"
          background={p.featured ? "#0d1a14" : "rgba(255,255,255,0.015)"}
          borderColor={p.featured ? "#1FAF6B" : "#1A1F1C"}
          borderRadius="16px"
          glareColor="#ffffff"
          glareOpacity={0.12}
          className="!block"
        >
          <div className="flex h-full flex-col p-8 text-left">
            <div className="flex items-center justify-between">
              <h3 className="display text-xl">{p.name}</h3>
              {p.featured && <span className="rounded-full bg-accent px-3 py-1 text-xs text-ink">Popular</span>}
            </div>
            <p className="mt-6 text-3xl">{p.price}</p>
            <p className="label mt-2">{p.time}</p>
            <p className="mt-6 text-sm text-muted">{p.body}</p>
            <ul className="mt-8 flex-1 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check size={14} className="text-accent" /> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={cn(
                "mt-10 rounded-full px-6 py-3 text-center text-sm font-medium",
                p.featured ? "bg-accent text-ink" : "border border-line hover:border-accent hover:text-accent",
              )}
            >
              Get a quote
            </Link>
          </div>
        </GlareHover>
      ))}
    </AnimatedContent>
  );
}
