"use client";

import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Course } from "@/lib/types";

type CourseCardProps = {
  course: Course;
  variants: Variants;
};

const iconMap = Icons as unknown as Record<string, LucideIcon>;

function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Icons.BookOpenCheck;
}

export function CourseCard({ course, variants }: CourseCardProps) {
  const Icon = getIcon(course.icon_name);
  const progress = Math.max(0, Math.min(100, course.progress));

  return (
    <motion.article
      variants={variants}
      whileHover={{ scale: 1.018, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="grain group relative isolate min-h-[220px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-glow"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(125,211,252,0.16),transparent_34%),radial-gradient(circle_at_88%_84%,rgba(255,184,107,0.12),transparent_32%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 -z-10 opacity-0 ring-1 ring-inset ring-signal/35 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        <header>
          <div className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-black/25 text-ion shadow-glow-strong">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-xl font-semibold leading-snug text-white">{course.title}</h2>
        </header>

        <section aria-label={`${course.title} progress`}>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Progress</span>
            <span className="font-medium text-slate-200">{progress}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-ion via-signal to-ember"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            />
          </div>
        </section>
      </div>
    </motion.article>
  );
}
