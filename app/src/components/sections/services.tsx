"use client";

import { usePortfolioContent } from "@/components/content-provider";
import { icons } from "@/components/ui/lucide-icons";

export function ServicesSection() {
  const { content } = usePortfolioContent();

  return (
    <section id="services" className="mx-auto mt-24 max-w-6xl">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="section-title">What I Craft</span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Product engineering meets cinematic storytelling.
          </h2>
        </div>
        <p className="max-w-xl text-slate-300">
          Every engagement combines deep technical expertise with visual
          narratives designed to captivate and convert.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {content.services.map((service) => {
          const Icon = icons[service.icon] ?? icons.sparkles;
          return (
            <div
              key={service.id}
              className="glass-panel relative overflow-hidden p-6 transition hover:border-slate-700/80 hover:bg-slate-900/80"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/20 blur-3xl" />
              <Icon className="mb-6 h-10 w-10 text-orange-400" />
              <h3 className="text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
