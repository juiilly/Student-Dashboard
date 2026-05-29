"use client";

import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { AlertTriangle, DatabaseZap } from "lucide-react";

type CourseStatusTileProps = {
  message: string;
  tone: "error" | "empty";
  variants: Variants;
};

export function CourseStatusTile({ message, tone, variants }: CourseStatusTileProps) {
  const isError = tone === "error";

  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.012, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      aria-live={isError ? "polite" : undefined}
      className={`relative isolate overflow-hidden rounded-lg border p-5 shadow-glow md:col-span-2 ${
        isError
          ? "border-amber-300/20 bg-amber-300/[0.06] text-amber-100"
          : "border-white/10 bg-white/[0.055] text-slate-100"
      }`}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_22%_20%,rgba(94,234,212,0.12),transparent_34%),radial-gradient(circle_at_88%_80%,rgba(255,184,107,0.1),transparent_28%)]" />
      {isError ? <AlertTriangle className="size-5" aria-hidden="true" /> : <DatabaseZap className="size-5 text-ion" aria-hidden="true" />}
      <h2 className="mt-4 text-lg font-semibold">{isError ? "Supabase connection needs attention" : "No active courses yet"}</h2>
      <p className={`mt-2 text-sm leading-6 ${isError ? "text-amber-100/75" : "text-slate-400"}`}>{message}</p>
    </motion.article>
  );
}
