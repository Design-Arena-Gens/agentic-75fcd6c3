"use client";

import Image from "next/image";
import { usePortfolioContent } from "@/components/content-provider";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  const { content } = usePortfolioContent();

  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <div className="glass-panel overflow-hidden p-8 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="section-title">Client Signals</span>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
              Teams trust Avery to merge story, craft, and scale.
            </h2>
          </div>
          <p className="max-w-2xl text-slate-300">
            Partnerships span SaaS, Web3, healthtech, and emerging startups
            building expressive digital experiences.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {content.testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="relative flex flex-col gap-4 rounded-3xl border border-slate-800/60 bg-slate-950/40 p-6"
            >
              <Quote className="absolute -top-4 left-6 h-8 w-8 text-orange-500/60" />
              <blockquote className="mt-4 text-lg text-slate-200">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-slate-800/60">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.client}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.client}
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
