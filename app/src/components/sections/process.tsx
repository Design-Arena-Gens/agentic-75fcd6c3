"use client";

import { usePortfolioContent } from "@/components/content-provider";
import { ArrowRight } from "lucide-react";

export function ProcessSection() {
  const { content } = usePortfolioContent();
  const process = content.process;

  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <div className="glass-panel overflow-hidden p-8 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="section-title">Methodology</span>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
              {process.title}
            </h2>
          </div>
          <p className="max-w-2xl text-slate-300">
            From direction-setting to production delivery, engagements stay
            transparent with shared dashboards, scorecards, and prototypes.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {process.steps.map((step, index) => (
            <div
              key={step.id}
              className="relative rounded-3xl border border-slate-800/60 bg-slate-950/40 p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-slate-300">{step.description}</p>
              {index < process.steps.length - 1 && (
                <ArrowRight
                  size={20}
                  className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-slate-700 md:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
