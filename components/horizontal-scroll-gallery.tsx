"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/content/projects";

export function HorizontalScrollGallery({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((projects.length - 1) / projects.length) * 100}%`]);

  return (
    <section ref={ref} style={{ height: `${projects.length * 70}vh` }} className="relative" aria-label="Project gallery">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6 px-5 md:px-8">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group relative h-[60vh] w-[80vw] shrink-0 overflow-hidden rounded-2xl border border-line md:w-[55vw]"
            >
              <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 55vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent p-6">
                <span className="display text-xl">{p.title}</span>
                <span className="label">{p.category}</span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
