"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Tabs } from "@/components/ui/tabs";
import { categories, type Project } from "@/content/projects";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <Tabs items={categories} value={filter} onChange={setFilter} label="Filter projects" />
      <motion.ul layout className="mt-12 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="display text-lg group-hover:text-accent">{p.title}</h3>
                  <span className="label">{p.category} · {p.year}</span>
                </div>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="mt-12 text-muted">No projects in this category yet.</p>}
    </div>
  );
}
