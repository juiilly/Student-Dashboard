"use client";

import type { Variants } from "framer-motion";
import { motion } from "framer-motion";

type ActivityTileProps = {
  variants: Variants;
};

const cells = [
  0, 1, 2, 3, 1, 0, 2, 3, 4, 2, 1, 3, 4, 4, 2, 0, 1, 3, 2, 4, 3, 1, 0, 2, 3, 4, 2, 1,
  3, 4, 4, 2, 3, 1, 0, 2, 3, 2, 4, 3, 1, 2,
];

const levels = [
  "bg-white/[0.06]",
  "bg-ion/20",
  "bg-ion/35",
  "bg-signal/45",
  "bg-ember/70",
];

export function ActivityTile({ variants }: ActivityTileProps) {
  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.012, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative isolate overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-glow md:col-span-2"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(255,184,107,0.13),transparent_30%),radial-gradient(circle_at_86%_72%,rgba(94,234,212,0.13),transparent_34%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 -z-10 opacity-0 ring-1 ring-inset ring-ember/30 transition-opacity duration-300 group-hover:opacity-100" />

      <header className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase text-slate-500">Activity</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Learning rhythm</h2>
        </div>
        <p className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-slate-300">
          42 sessions
        </p>
      </header>

      <section aria-label="Mock contribution graph" className="relative z-10 mt-7 grid grid-cols-14 gap-2">
        {cells.map((level, index) => (
          <motion.span
            key={`${level}-${index}`}
            className={`aspect-square rounded-[5px] ${levels[level]}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.18 + index * 0.012 }}
          />
        ))}
      </section>
    </motion.article>
  );
}
