"use client";

import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-5 text-center">
      <p className="label">Something broke</p>
      <h1 className="display mt-6 text-4xl md:text-6xl">Glitch in the pixels</h1>
      <p className="mt-6 text-muted">An unexpected error happened. Try again, or message us if it keeps happening.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button onClick={reset} className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink hover:bg-accent">Try again</button>
        <Link href="/" className="rounded-full border border-line px-6 py-3 text-sm hover:border-accent">Home</Link>
        <a href={whatsappLink("Hi, I found a problem on your website.")} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm hover:border-accent">
          Report it
        </a>
      </div>
    </section>
  );
}
