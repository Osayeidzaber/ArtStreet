import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon as Instagram } from "@/components/instagram-icon";
import { ContactForm } from "@/components/contact-form";
import { CopyToClipboard } from "@/components/copy-to-clipboard";
import { Section } from "@/components/section";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Start a project with ArtStreet Studio. WhatsApp, phone or email." };

const links = [
  { icon: MessageCircle, label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(), external: true },
  { icon: Phone, label: "Phone", value: site.phoneDisplay, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, copy: true },
  { icon: Instagram, label: "Instagram", value: `@${site.instagramHandle}`, href: site.instagram, external: true },
];

export default function Contact() {
  return (
    <Section label="Contact" className="pt-36 md:pt-44">
      <h1 className="display max-w-4xl text-4xl md:text-7xl">Let&apos;s build something</h1>
      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <ul className="border-t border-line">
          {links.map(({ icon: Icon, ...l }) => (
            <li key={l.label} className="flex items-center justify-between gap-4 border-b border-line py-6">
              <a
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-5"
              >
                <Icon size={20} className="text-accent" />
                <span>
                  <span className="label block">{l.label}</span>
                  <span className="mt-1 block text-xl transition-colors group-hover:text-accent md:text-2xl">{l.value}</span>
                </span>
              </a>
              {l.copy && <CopyToClipboard value={l.value} label="Email" />}
            </li>
          ))}
        </ul>
        <div className="relative">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
