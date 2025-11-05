"use client";

import { FormEvent, useState } from "react";
import { usePortfolioContent } from "@/components/content-provider";
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  Send,
} from "lucide-react";
import Link from "next/link";

const initialForm = {
  name: "",
  email: "",
  company: "",
  budget: "",
  timeline: "",
  details: "",
};

export function ContactSection() {
  const { content } = usePortfolioContent();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        throw new Error("Network error");
      }
      setForm(initialForm);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="mx-auto mt-24 max-w-6xl pb-24">
      <div className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
        <div className="glass-panel p-8 md:p-10">
          <span className="section-title">Collaborate</span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            {content.contact.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            {content.contact.description}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 grid gap-4 md:grid-cols-2"
          >
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Name
              <input
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                required
                className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="Your name"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Email
              <input
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
                required
                type="email"
                className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="hello@team.com"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Company
              <input
                value={form.company}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, company: event.target.value }))
                }
                className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="Studio or brand"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Budget
              <input
                value={form.budget}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, budget: event.target.value }))
                }
                className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="USD budget range"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Timeline
              <input
                value={form.timeline}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, timeline: event.target.value }))
                }
                className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="Kickoff date, deadline, etc."
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
              Project Vision
              <textarea
                value={form.details}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, details: event.target.value }))
                }
                rows={5}
                className="rounded-2xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-base text-white focus:border-orange-400 focus:outline-none"
                placeholder="Share goals, audiences, deliverables, or inspirations."
              />
            </label>
            <button
              type="submit"
              className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Sent
                </>
              ) : status === "error" ? (
                <>
                  <CheckCircle2 className="h-4 w-4 rotate-45 text-red-400" />
                  Retry
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Share project
                </>
              )}
            </button>
          </form>
        </div>
        <aside className="glass-panel flex flex-col gap-6 p-8 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
              Direct channels
            </p>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <Link href={`mailto:${content.contact.email}`} className="hover:text-white">
                  {content.contact.email}
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <Link href={`tel:${content.contact.phone}`} className="hover:text-white">
                  {content.contact.phone}
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span>{content.contact.location}</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
              Social
            </p>
            <div className="mt-4 grid gap-3">
              {content.contact.socials.map((social) => (
                <Link
                  key={social.id}
                  href={social.url}
                  className="flex items-center justify-between rounded-xl border border-slate-800/60 bg-slate-950/50 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-300 transition hover:border-orange-400 hover:text-orange-200"
                >
                  {social.label}
                  <span>↗</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
