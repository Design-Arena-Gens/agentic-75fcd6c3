"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePortfolioContent } from "@/components/content-provider";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import clsx from "classnames";

const sections = [
  { href: "#hero", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const {
    content: { profile },
  } = usePortfolioContent();
  const [open, setOpen] = useState(false);

  const initials = useMemo(() => {
    if (!profile?.name) return "AC";
    const parts = profile.name.split(" ");
    return parts
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [profile]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full border border-slate-800/60 bg-slate-900/60 px-6 py-4 mt-6 shadow-lg shadow-black/40">
        <Link href="#hero" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-sm font-semibold tracking-widest text-white shadow-inner shadow-black/50">
            {initials}
          </span>
          <div className="hidden flex-col md:flex">
            <span className="text-sm font-medium uppercase tracking-[0.4em] text-slate-400">
              {profile.role}
            </span>
            <span className="text-lg font-semibold text-white">
              {profile.name}
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {section.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full border border-slate-700/80 bg-slate-800/60 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            Admin
          </Link>
        </nav>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden rounded-full border border-slate-800 bg-slate-900/80 p-2 text-slate-100"
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div
        className={clsx(
          "md:hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="mx-auto mt-3 flex max-w-6xl flex-col gap-3 rounded-2xl border border-slate-800/60 bg-slate-900/70 px-5 py-4">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800/80"
              onClick={() => setOpen(false)}
            >
              {section.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full border border-slate-700/80 bg-slate-800/60 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-slate-300 transition hover:border-slate-500 hover:text-white"
            onClick={() => setOpen(false)}
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
