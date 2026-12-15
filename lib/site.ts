export const site = {
  name: "ArtStreet Studio",
  formerly: "Synapse Studio",
  tagline: "We build beyond pixels.",
  description:
    "ArtStreet Studio is a website development agency from Bangladesh building fast, minimal websites, web apps and React component systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://artstreet.studio",
  established: 2026,
  phoneDisplay: "01723427226",
  phoneHref: "tel:+8801723427226",
  whatsapp: "https://wa.me/8801723427226",
  whatsappMessage: "Hi ArtStreet Studio, I'd like to discuss a project.",
  email: "synapsexstudio@gmail.com",
  instagramHandle: "artstreet.studio",
  instagram: "https://instagram.com/artstreet.studio",
  partnerHandle: "streetify.shop.bd",
  partner: "https://instagram.com/streetify.shop.bd",
};

export const whatsappLink = (text: string = site.whatsappMessage) =>
  `${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
