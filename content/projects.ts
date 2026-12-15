export type ProjectCategory = "Web" | "E-commerce" | "Branding" | "Components";

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: ProjectCategory;
  summary: string;
  image: string;
  url?: string;
  services: string[];
  stack: string[];
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  isPlaceholder: boolean;
};

export const projects: Project[] = [
  {
    slug: "streetify",
    title: "Streetify",
    client: "Streetify.shop.bd",
    year: 2026,
    category: "E-commerce",
    summary: "A fast, mobile-first streetwear store built for drops that sell out in minutes.",
    image: "/work/streetify.svg",
    url: "https://streetify.shop.bd",
    services: ["E-commerce", "UI/UX", "Development"],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    challenge:
      "Streetify sells limited drops to a mobile-heavy audience in Bangladesh. The old storefront was slow on 4G and lost customers at checkout.",
    solution:
      "We rebuilt the store as a server-rendered Next.js app with image optimisation, a one-page checkout and cash-on-delivery as a first-class option.",
    results: [
      { label: "Mobile load time", value: "1.4s" },
      { label: "Checkout steps", value: "3 → 1" },
      { label: "Lighthouse", value: "98" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "nokshi-kitchen",
    title: "Nokshi Kitchen",
    client: "Nokshi Kitchen",
    year: 2026,
    category: "Web",
    summary: "A warm, editorial website and reservation flow for a Dhaka restaurant.",
    image: "/work/nokshi.svg",
    services: ["Web Design", "Development"],
    stack: ["Next.js", "Framer Motion"],
    challenge: "Reservations were handled by phone only, and the menu lived in a PDF.",
    solution: "A typed menu, a booking flow that hands off to WhatsApp, and a design that feels like the room.",
    results: [
      { label: "Online bookings", value: "+62%" },
      { label: "Bounce rate", value: "−38%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "padma-ledger",
    title: "Padma Ledger",
    client: "Padma Ledger",
    year: 2026,
    category: "Web",
    summary: "A dashboard web app for small shops to track stock, sales and dues.",
    image: "/work/padma.svg",
    services: ["Product Design", "Web App"],
    stack: ["Next.js", "TypeScript", "Postgres"],
    challenge: "Shop owners tracked everything in notebooks and lost track of customer dues.",
    solution: "A simple dashboard that works on a cheap Android phone, in Bangla and English.",
    results: [
      { label: "Shops onboarded", value: "40+" },
      { label: "Daily active", value: "71%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "riverline-identity",
    title: "Riverline",
    client: "Riverline Logistics",
    year: 2026,
    category: "Branding",
    summary: "Identity and website for a river freight startup.",
    image: "/work/riverline.svg",
    services: ["Branding", "Web Design"],
    stack: ["Figma", "Next.js"],
    challenge: "A new company competing with decades-old players needed to look trustworthy on day one.",
    solution: "A calm, confident identity system carried into a fast marketing site.",
    results: [{ label: "Leads in month one", value: "120" }],
    isPlaceholder: true,
  },
  {
    slug: "pixel-kit",
    title: "Pixel Kit",
    client: "Internal",
    year: 2026,
    category: "Components",
    summary: "Our own library of 30+ animated, accessible React components.",
    image: "/work/pixelkit.svg",
    services: ["Design System", "React"],
    stack: ["React", "Framer Motion", "Tailwind CSS"],
    challenge: "Every project re-solved the same motion and interaction problems.",
    solution: "A typed, documented component kit we reuse and ship to clients.",
    results: [
      { label: "Components", value: "30+" },
      { label: "Build time saved", value: "~40%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "shapla-store",
    title: "Shapla Store",
    client: "Shapla",
    year: 2026,
    category: "E-commerce",
    summary: "A handcrafted-goods shop with bKash-ready checkout.",
    image: "/work/shapla.svg",
    services: ["E-commerce", "Branding"],
    stack: ["Next.js", "Stripe-style checkout"],
    challenge: "Artisans needed a store that told their story without slowing down sales.",
    solution: "Story-led product pages and a lightweight, mobile-first checkout.",
    results: [{ label: "Conversion", value: "3.1%" }],
    isPlaceholder: true,
  },
];

export const categories = ["All", "Web", "E-commerce", "Branding", "Components"] as const;
