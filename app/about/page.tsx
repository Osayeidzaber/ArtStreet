import type { Metadata } from "next";
import { TypedIntro } from "@/components/about/typed-intro";
import { Values } from "@/components/about/values";
import { Manifesto } from "@/components/home/manifesto";
import { StackLoop } from "@/components/home/stack-loop";
import { Stats } from "@/components/home/stats";
import { InstagramFeed } from "@/components/instagram-feed";
import { Section } from "@/components/section";
import { stats, techStack } from "@/content/site-content";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "ArtStreet Studio is a small web studio from Bangladesh, est. 2026." };
export const revalidate = 3600;

const values = [
  { t: "Speed is design", b: "Most of our users are on phones and mobile data. A fast site is the first thing we design." },
  { t: "Fewer, better things", b: "We cut what doesn't help your customer. What's left gets real care." },
  { t: "Built to keep", b: "Typed, documented React that your next developer will thank you for." },
];

export default function About() {
  return (
    <>
      <Section label="About" className="pt-36 md:pt-44">
        <h1 className="display max-w-5xl text-4xl md:text-7xl">A small studio that builds beyond pixels</h1>
        <div className="mt-16 grid items-start gap-12 md:grid-cols-2">
          <p className="text-xl leading-relaxed text-muted">
            {site.name}, formerly {site.formerly}, started in {site.established} in Bangladesh with one idea: local brands deserve
            world-class websites. We design and build them with Next.js and React, and ship them on Vercel.
          </p>
          <TypedIntro />
        </div>
      </Section>
      <Section label="Belief">
        <Manifesto text="Every pixel should earn its place. If it doesn't make your site faster, clearer or more yours, we take it out." />
      </Section>
      <Section label="What we believe" title="Our values">
        <Values items={values} />
      </Section>
      <Section label="Numbers">
        <Stats items={stats} />
      </Section>
      <section className="py-16" aria-label="Tech stack">
        <StackLoop items={techStack} />
      </section>
      <Section label={`@${site.instagramHandle}`} title="Follow the studio">
        <InstagramFeed limit={6} />
      </Section>
    </>
  );
}
