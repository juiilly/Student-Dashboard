"use client";

import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { Flame, Sparkles, Zap } from "lucide-react";

type HeroTileProps = {
  variants: Variants;
};

export function HeroTile({ variants }: HeroTileProps) {
  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.012, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="grain group relative isolate overflow-hidden rounded-lg border border-white/10 bg-graphite/90 p-6 shadow-glow md:col-span-2 lg:row-span-2"
    >
      <div className="absolute inset-0 -z-10 bg-mesh-radial opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 -z-10 opacity-0 ring-1 ring-inset ring-ion/35 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-between gap-10">
        <header>
          <span className="inline-flex items-center gap-2 rounded-full border border-ion/20 bg-ion/10 px-3 py-1 text-xs font-medium text-ion">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Neural learning track
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Welcome back, Mira
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            Your active courses are streamed from Supabase and ready for a focused study block.
          </p>
        </header>

        <section aria-label="Daily learning streak" className="grid gap-6 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">Daily streak</p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-semibold text-white">
              <Flame className="size-6 text-ember" aria-hidden="true" />
              18
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Focus today</p>
            <p className="mt-2 text-3xl font-semibold text-white">92m</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Next unlock</p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-semibold text-white">
              <Zap className="size-6 text-signal" aria-hidden="true" />
              2x
            </p>
          </div>
        </section>
      </div>
    </motion.article>
  );
}
