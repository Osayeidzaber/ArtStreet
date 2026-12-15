"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  budget: z.string("Please choose a budget").min(1, "Please choose a budget"),
  type: z.string("Please choose a project type").min(1, "Please choose a project type"),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)"),
  company: z.string().max(0).optional(),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<string, string>>;
  sent?: boolean;
  summary?: string;
};

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    if (form.get("company")) return { status: "success", sent: true };
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { status: "error", errors, message: "Please fix the highlighted fields." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) return { status: "error", message: "Too many messages. Please try again later or WhatsApp us." };

  const { name, email, budget, type, message } = parsed.data;
  const summary = `Hi ArtStreet Studio, I'm ${name} (${email}). Project: ${type}. Budget: ${budget}. ${message}`;

  if (!process.env.RESEND_API_KEY) return { status: "success", sent: false, summary };

  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "ArtStreet Website <onboarding@resend.dev>",
    to: site.email,
    replyTo: email,
    subject: `New project enquiry — ${name} (${type})`,
    text: `Name: ${name}\nEmail: ${email}\nProject: ${type}\nBudget: ${budget}\n\n${message}`,
  });

  if (error) return { status: "error", message: "We couldn't send that. Please WhatsApp us instead.", summary };
  return { status: "success", sent: true, summary };
}
