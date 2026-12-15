"use client";

import { MessageCircle } from "lucide-react";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const budgets = ["Under ৳40,000", "৳40,000 – ৳80,000", "৳80,000 – ৳1,50,000", "৳1,50,000+"];
const types = ["Website", "E-commerce", "Web app", "React components", "Branding", "Other"];

const field = "w-full rounded-xl border border-line bg-transparent px-4 py-3 text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-line p-10" role="status">
        <p className="display text-2xl">{state.sent ? "Message sent." : "Thanks — got it."}</p>
        <p className="mt-4 text-muted">
          {state.sent ? "We usually reply within a day." : "Email delivery isn't set up yet, so the fastest way to reach us is WhatsApp."}
        </p>
        <a
          href={whatsappLink(state.summary)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink"
        >
          <MessageCircle size={16} /> Or message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={e.name}>
          <input id="name" name="name" autoComplete="name" required aria-invalid={!!e.name} aria-describedby={e.name ? "name-err" : undefined} className={cn(field, e.name && "border-red-400")} />
        </Field>
        <Field id="email" label="Email" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!e.email} aria-describedby={e.email ? "email-err" : undefined} className={cn(field, e.email && "border-red-400")} />
        </Field>
        <Field id="budget" label="Budget (BDT)" error={e.budget}>
          <select id="budget" name="budget" defaultValue="" aria-invalid={!!e.budget} className={cn(field, "bg-ink")}>
            <option value="" disabled>Choose…</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Field id="type" label="Project type" error={e.type}>
          <select id="type" name="type" defaultValue="" aria-invalid={!!e.type} className={cn(field, "bg-ink")}>
            <option value="" disabled>Choose…</option>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <Field id="message" label="Message" error={e.message}>
        <textarea id="message" name="message" rows={6} aria-invalid={!!e.message} className={cn(field, "resize-none", e.message && "border-red-400")} placeholder="Tell us about your project, timeline and goals." />
      </Field>
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && state.message && <p className="text-sm text-red-400" role="alert">{state.message}</p>}
      <Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"}</Button>
    </form>
  );
}
