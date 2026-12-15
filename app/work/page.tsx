import type { Metadata } from "next";
import { WorkGrid } from "@/components/work-grid";
import { Section } from "@/components/section";
import { HorizontalScrollGallery } from "@/components/horizontal-scroll-gallery";
import { projects } from "@/content/projects";
import { VelocityBand } from "@/components/home/velocity-band";

export const metadata: Metadata = { title: "Work", description: "Websites, stores, brands and component systems by ArtStreet Studio." };

export default function WorkPage() {
  return (
    <>
      <Section label="Work" title="Selected projects" className="pt-36 md:pt-44">
        <WorkGrid projects={projects} />
      </Section>
      <VelocityBand rows={["Selected work", "2026 — ArtStreet"]} />
      <div className="mx-auto mt-16 max-w-7xl px-5 md:px-8">
        <p className="label">Scroll sideways →</p>
      </div>
      <HorizontalScrollGallery projects={projects} />
    </>
  );
}
