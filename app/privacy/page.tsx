import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "How ArtStreet Studio handles your data." };

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:pt-44">
      <p className="label">Legal</p>
      <h1 className="display mt-6 text-4xl md:text-6xl">Privacy</h1>
      <div className="mt-12 space-y-8 leading-relaxed text-muted [&_h2]:display [&_h2]:text-lg [&_h2]:text-fg">
        <section>
          <h2>What we collect</h2>
          <p className="mt-3">When you use our contact form we receive your name, email, budget, project type and message. We don&apos;t use tracking cookies.</p>
        </section>
        <section>
          <h2>How we use it</h2>
          <p className="mt-3">Only to reply to your enquiry and to work with you on a project. We never sell or share your details.</p>
        </section>
        <section>
          <h2>Third parties</h2>
          <p className="mt-3">The site is hosted on Vercel. Form emails are delivered by Resend. Our Instagram feed is loaded from Instagram on our server.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p className="mt-3">To see or delete your data, email <a className="text-fg underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </section>
      </div>
    </article>
  );
}
