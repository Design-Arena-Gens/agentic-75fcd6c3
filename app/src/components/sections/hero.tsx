"use client";

import { usePortfolioContent } from "@/components/content-provider";
import { ArrowUpRight, Download, MapPin, Share2 } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { useRive } from "@rive-app/react-canvas";

const Spline = dynamic(
  () => import("@splinetool/react-spline").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-700 border-t-orange-500" />
      </div>
    ),
  },
);

export function HeroSection() {
  const { content } = usePortfolioContent();

  const { RiveComponent } = useRive({
    src: content.hero.riveUrl,
    autoplay: true,
  });

  const highlights = useMemo(
    () => [
      { label: content.profile.location, icon: MapPin },
      { label: content.profile.availability, icon: Share2 },
    ],
    [content.profile.availability, content.profile.location],
  );

  return (
    <section
      id="hero"
      className="relative mx-auto flex max-w-6xl flex-col gap-10 py-16 md:flex-row md:items-center md:gap-16 lg:py-24"
    >
      <div className="relative z-10 flex-1">
        <div className="glass-panel p-8 md:p-10">
          <span className="section-title">{content.hero.subtitle}</span>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
            {content.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300 md:text-xl">
            {content.hero.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={content.hero.ctaPrimary.href}
              className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-orange-400"
            >
              {content.hero.ctaPrimary.label}
              <ArrowUpRight size={18} />
            </Link>
            <Link
              href={content.hero.ctaSecondary.href}
              className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              <Download size={18} />
              {content.hero.ctaSecondary.label}
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            {highlights.map((item) => (
              <span
                key={item.label}
                className="flex items-center gap-2 rounded-full border border-slate-800/60 bg-slate-900/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.4em] text-slate-400"
              >
                <item.icon size={16} className="text-orange-400" />
                {item.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/50">
            <Image
              src={content.profile.headshot}
              alt={content.profile.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              {content.profile.role}
            </p>
            <p className="text-lg font-semibold text-white">
              {content.profile.name}
            </p>
            <p className="max-w-md text-sm text-slate-400">
              {content.profile.tagline}
            </p>
          </div>
        </div>
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-0 -top-20 -z-10 rounded-full bg-gradient-to-tr from-orange-500/20 via-sky-500/10 to-transparent blur-3xl" />
        <div className="glass-panel relative h-[500px] overflow-hidden border-slate-800/60 bg-slate-900/50 p-4">
          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
            <span>Live Prototype</span>
            <span>Powered by Spline + Rive</span>
          </div>
          <div className="mt-10 grid h-full grid-rows-[2fr,1fr] gap-4">
            <div className="overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-950/60">
              <Spline scene={content.hero.splineUrl} />
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-slate-800/60 bg-slate-950/60 p-4">
              <div className="h-28 w-28 overflow-hidden rounded-2xl border border-slate-800/70 bg-black/60">
                {RiveComponent ? (
                  <RiveComponent className="size-full" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-slate-500">
                    Loading motion
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
                  Motion systems
                </p>
                <p className="text-base text-slate-200">
                  Rive animations for micro-interactions, brand systems, and
                  responsive storytelling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
