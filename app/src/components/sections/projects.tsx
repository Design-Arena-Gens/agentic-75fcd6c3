"use client";

import Image from "next/image";
import Link from "next/link";
import { usePortfolioContent } from "@/components/content-provider";
import { ArrowUpRight, Eye } from "lucide-react";

export function ProjectsSection() {
  const { content } = usePortfolioContent();

  return (
    <section id="projects" className="mx-auto mt-24 max-w-6xl">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="section-title">Projects</span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Selected launches, prototypes, and design systems.
          </h2>
        </div>
        <p className="max-w-xl text-slate-300">
          A blend of production-ready codebases, cross-platform design systems,
          and immersive brand experiences for teams scaling into their next
          chapter.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {content.projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-900/60 transition hover:-translate-y-1 hover:border-slate-700/70 hover:bg-slate-900/80"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
                {project.category}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  {project.summary}
                </p>
                <p className="text-sm text-slate-300">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-800/60 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <Link
                  href={project.link}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-orange-400 hover:text-orange-200"
                >
                  View project
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col justify-between gap-6 rounded-3xl border border-slate-800/60 bg-slate-900/60 px-8 py-6 md:flex-row md:items-center">
        <div>
          <p className="section-title">Interactive Libraries</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            Want to explore prototypes & production builds?
          </h3>
          <p className="mt-2 max-w-2xl text-slate-300">
            Access live Figma files, Spline scenes, code sandboxes, and motion
            explorations curated per engagement.
          </p>
        </div>
        <Link
          href="https://notion.so"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-white/20"
        >
          Request access
          <Eye size={18} />
        </Link>
      </div>
    </section>
  );
}
