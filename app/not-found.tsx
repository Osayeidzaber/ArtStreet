import Link from "next/link";
import { FuzzyHeadline } from "@/components/fuzzy-headline";
import { nav } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 pb-16 pt-36 md:px-8">
      <p className="label">Error 404 · Page not found</p>
      <FuzzyHeadline />
      <p className="mt-8 max-w-md text-muted">This page doesn&apos;t exist, or it moved somewhere better. Try one of these:</p>
      <ul className="mt-10 border-t border-line">
        {[{ href: "/", label: "Home" }, ...nav].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-center justify-between border-b border-line py-5 text-2xl hover:text-accent md:text-3xl">
              <span className="display">{l.label}</span>
              <span className="transition-transform group-hover:translate-x-2">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
