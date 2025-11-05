"use client";

import { usePortfolioContent } from "@/components/content-provider";

export function ExperienceSection() {
  const { content } = usePortfolioContent();

  return (
    <section id="experience" className="mx-auto mt-24 max-w-6xl">
      <div className="flex flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <span className="section-title">Trajectory</span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Experience designing & shipping for global teams.
          </h2>
        </div>
        <p className="max-w-xl text-slate-300">
          Leading collaborative squads across product, design, and brand to
          deliver measurable business outcomes.
        </p>
      </div>
      <div className="mt-10 space-y-6">
        {content.experience.map((item) => (
          <div
            key={item.id}
            className="glass-panel flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="text-sm uppercase tracking-[0.35em] text-slate-400">
              {item.year}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                {item.organization}
              </p>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
