"use client";

import FlowingMenu from "@/components/reactbits/FlowingMenu";
import type { Project } from "@/content/projects";

export function WorkShowcase({ projects }: { projects: Project[] }) {
  return (
    <div className="h-[520px] md:h-[640px]">
      <FlowingMenu
        items={projects.map((p) => ({
          text: p.title,
          link: `/work/${p.slug}`,
          image: p.image,
          marquee: `${p.category} · ${p.summary}`,
          meta: String(p.year),
        }))}
        textColor="#EDEDED"
        bgColor="transparent"
        marqueeBgColor="#1FAF6B"
        marqueeTextColor="#07090A"
        borderColor="#1A1F1C"
        showIndex
        showArrow
        ariaLabel="Selected projects"
      />
    </div>
  );
}
