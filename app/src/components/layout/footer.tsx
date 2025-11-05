"use client";

import Link from "next/link";
import { usePortfolioContent } from "@/components/content-provider";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const { content } = usePortfolioContent();

  return (
    <footer className="mx-auto mt-16 max-w-6xl pb-12">
      <div className="glass-panel flex flex-col items-start gap-4 rounded-3xl p-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
            Studio
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            {content.profile.name}
          </p>
          <p>{content.profile.role}</p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300 transition hover:border-orange-400 hover:text-orange-200"
          >
            Back to top
            <ArrowUpRight size={16} />
          </Link>
          <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
            © {new Date().getFullYear()} Crafted with Spline + Rive + Next.js
          </span>
        </div>
      </div>
    </footer>
  );
}
