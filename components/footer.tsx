"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { InstagramIcon } from "@/components/instagram-icon";
import DecryptedText from "@/components/reactbits/DecryptedText";
import TextType from "@/components/reactbits/TextType";
import { nav, site, whatsappLink } from "@/lib/site";

function DhakaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit" }));
    fmt();
    const t = setInterval(fmt, 30_000);
    return () => clearInterval(t);
  }, []);
  return <span suppressHydrationWarning>{time || "--:--"} in Dhaka</span>;
}

const contact = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(), external: true },
  { label: "Phone", value: site.phoneDisplay, href: site.phoneHref },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="label">Next step</p>
            <div className="display mt-4 min-h-[1.3em] text-3xl md:text-5xl">
              <TextType
                text={["Got an idea?", "Need a store?", "Want a faster site?", "Let's talk."]}
                typingSpeed={60}
                pauseDuration={1600}
                cursorCharacter="_"
                cursorColor="#1FAF6B"
                startOnVisible
              />
            </div>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-medium text-ink"
            >
              Start a project
              <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
            </Link>
          </div>
          <ul className="space-y-6 self-end">
            {contact.map((c) => (
              <li key={c.label} className="border-b border-line pb-4">
                <p className="label">{c.label}</p>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="mt-1 block text-xl hover:text-accent md:text-2xl"
                >
                  <DecryptedText text={c.value} animateOn="hover" speed={40} encryptedClassName="text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 text-sm sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="label mb-4">Pages</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-accent">Home</Link></li>
              {nav.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-accent">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4">Social</p>
            <ul className="space-y-2">
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
                  <InstagramIcon size={14} /> @{site.instagramHandle}
                </a>
              </li>
              <li>
                <a href={site.partner} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  Powered by @{site.partnerHandle}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label mb-4">Studio</p>
            <ul className="space-y-2 text-muted">
              <li>Bangladesh 🇧🇩 · remote worldwide</li>
              <li><DhakaClock /></li>
              <li>Est. {site.established}</li>
            </ul>
          </div>
          <div>
            <p className="label mb-4">Legal</p>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="hover:text-accent">Privacy</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-accent">Sitemap</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 select-none px-5 md:px-8" aria-hidden>
        <svg viewBox="0 0 1000 120" className="block h-auto w-full" role="presentation">
          <defs>
            <linearGradient id="wordmark" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#1A1F1C" />
              <stop offset="0.55" stopColor="#1F2A24" />
              <stop offset="1" stopColor="#1FAF6B" />
            </linearGradient>
          </defs>
          <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#wordmark)" fontFamily="var(--font-michroma)" fontSize="118">
            ARTSTREET
          </text>
        </svg>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-8 text-xs text-muted md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} {site.name}. Formerly {site.formerly}.</p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
