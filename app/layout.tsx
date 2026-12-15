import type { Metadata, Viewport } from "next";
import { Inter, Michroma } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { GlowBackground } from "@/components/glow-background";
import { Navbar } from "@/components/navbar";
import { Preloader } from "@/components/preloader";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ToastProvider } from "@/components/toast";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const michroma = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-michroma", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  keywords: ["web development agency Bangladesh", "Next.js agency", "React components", "website design Dhaka", "e-commerce website Bangladesh"],
  openGraph: { type: "website", siteName: site.name, url: site.url, title: site.name, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#07090A" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.formerly,
  url: site.url,
  slogan: site.tagline,
  foundingDate: String(site.established),
  email: site.email,
  telephone: "+8801723427226",
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  sameAs: [site.instagram, site.partner],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${michroma.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ToastProvider>
          <GlowBackground />
          <SmoothScroll />
          <Preloader />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <BackToTop />
        </ToastProvider>
      </body>
    </html>
  );
}
