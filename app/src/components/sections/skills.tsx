"use client";

import { usePortfolioContent } from "@/components/content-provider";

export function SkillsSection() {
  const { content } = usePortfolioContent();

  return (
    <section id="skills" className="mx-auto mt-24 max-w-6xl">
      <div className="flex flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <span className="section-title">Capabilities</span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Hybrid skillset across strategy, design, and code.
          </h2>
        </div>
        <p className="max-w-xl text-slate-300">
          Pairing research-backed UX, expressive motion systems, and resilient
          product engineering to ship meaningful experiences.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {content.skills.map((group) => (
          <div
            key={group.id}
            className="glass-panel p-6 transition hover:border-slate-700/80 hover:bg-slate-900/80"
          >
            <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between rounded-xl border border-slate-800/60 bg-slate-900/60 px-4 py-2"
                >
                  <span>{item}</span>
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    Core
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
