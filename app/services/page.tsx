import type { Metadata } from "next";
import { VelocityBand } from "@/components/home/velocity-band";
import { Section } from "@/components/section";
import { PackageCards } from "@/components/services/package-cards";
import { ServiceTilts } from "@/components/services/service-tilts";
import { StackedCards } from "@/components/stacked-cards";
import { Accordion } from "@/components/ui/accordion";
import { faqs, packages, processSteps, services } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, e-commerce, web apps, React components and branding by ArtStreet Studio. Packages and pricing in BDT.",
};

export default function Services() {
  return (
    <>
      <Section label="Services" className="pt-36 md:pt-44">
        <h1 className="display max-w-5xl text-4xl md:text-7xl">Everything you need to launch online</h1>
        <p className="mt-8 max-w-2xl text-lg text-muted">
          From a single landing page to a full store or web app, we design, build and ship it, then help it grow.
        </p>
      </Section>
      <VelocityBand rows={["Design · Build · Launch", "Fast · Minimal · Yours"]} />
      <Section label="What we do" title="Services">
        <ServiceTilts items={services} />
      </Section>
      <Section label="Pricing" title="Packages">
        <PackageCards items={packages} />
        <p className="mt-8 text-sm text-muted">Prices are starting points. You get a fixed quote after a short call.</p>
      </Section>
      <Section label="Process" title="How a project runs">
        <StackedCards steps={processSteps} />
      </Section>
      <Section label="FAQ" title="Before you ask">
        <Accordion items={faqs} />
      </Section>
    </>
  );
}
