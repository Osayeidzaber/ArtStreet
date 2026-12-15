"use client";

import { useState } from "react";
import Stack from "@/components/reactbits/Stack";

type T = { quote: string; name: string; company: string };

export function FeedbackStack({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="grid items-center gap-16 md:grid-cols-2">
      <div className="mx-auto h-80 w-72 sm:h-96 sm:w-80">
        <Stack
          layout="fan"
          sendToBackOnClick
          frameColor="#1A1F1C"
          onChange={setI}
          cards={items.map((t) => (
            <figure key={t.company} className="flex h-full w-full flex-col justify-between bg-[#0d1110] p-7">
              <span className="display text-4xl text-accent">&ldquo;</span>
              <blockquote className="text-lg leading-snug">{t.quote}</blockquote>
              <figcaption className="label">{t.name} — {t.company}</figcaption>
            </figure>
          ))}
        />
      </div>
      <div>
        <p className="text-muted">Drag or click the cards.</p>
        <p className="display mt-6 text-5xl text-fg">
          {String((i % items.length) + 1).padStart(2, "0")}
          <span className="text-muted"> / {String(items.length).padStart(2, "0")}</span>
        </p>
      </div>
    </div>
  );
}
