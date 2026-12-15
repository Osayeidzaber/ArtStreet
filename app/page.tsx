import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Cta } from "@/components/home/cta";
import { FeedbackStack } from "@/components/home/feedback-stack";
import { Manifesto } from "@/components/home/manifesto";
import { ServiceCards } from "@/components/home/service-cards";
import { StackLoop } from "@/components/home/stack-loop";
import { Stats } from "@/components/home/stats";
import { VelocityBand } from "@/components/home/velocity-band";
import { WorkShowcase } from "@/components/home/work-showcase";
import { HorizontalScrollGallery } from "@/components/horizontal-scroll-gallery";
import { InstagramFeed } from "@/components/instagram-feed";
import { Section } from "@/components/section";
import { StackedCards } from "@/components/stacked-cards";
import { Accordion } from "@/components/ui/accordion";
import { projects } from "@/content/projects";
import { faqs, processSteps, services, stats, techStack, testimonials, velocityRows } from "@/content/site-content";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <VelocityBand rows={velocityRows} />

      <Section id="manifesto" label="Manifesto">
        <Manifesto text="We build beyond pixels. Fast websites, honest interfaces and React components that feel as good as they look — made in Bangladesh for brands anywhere." />
      </Section>

      <Section label="Services" title="What we build">
        <ServiceCards items={services} />
      </Section>

      <Section label="Selected work" title="Recent projects" className="pb-10 md:pb-16">
        <WorkShowcase projects={projects.slice(0, 4)} />
      </Section>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="label">Scroll sideways →</p>
      </div>
      <HorizontalScrollGallery projects={projects} />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent hover:text-accent">
          All work <ArrowUpRight size={16} />
        </Link>
      </div>

      <Section label="Process" title="How we work">
        <StackedCards steps={processSteps} />
      </Section>

      <Section label="Numbers">
        <Stats items={stats} />
      </Section>

      <section className="py-16" aria-label="Tech stack">
        <StackLoop items={techStack} />
      </section>

      <Section label="Client Feedback" title="What clients say">
        <FeedbackStack items={testimonials} />
      </Section>

      <Section label={`From the Studio — @${site.instagramHandle}`} title="On Instagram">
        <InstagramFeed />
      </Section>

      <Section label="FAQ" title="Questions, answered">
        <Accordion items={faqs} />
      </Section>

      <Section>
        <Cta />
      </Section>
    </>
  );
}
