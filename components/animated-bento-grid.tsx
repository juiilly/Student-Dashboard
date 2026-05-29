"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ActivityTile } from "@/components/activity-tile";
import { CourseStatusTile } from "@/components/course-status-tile";
import { CourseCard } from "@/components/course-card";
import { HeroTile } from "@/components/hero-tile";
import type { Course } from "@/lib/types";

type AnimatedBentoGridProps = {
  courses: Course[];
  error: string | null;
};

const container: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 26,
    },
  },
};

export function AnimatedBentoGrid({ courses, error }: AnimatedBentoGridProps) {
  return (
    <motion.section
      aria-label="Learning dashboard"
      variants={container}
      initial="hidden"
      animate="show"
      className="grid auto-rows-[minmax(182px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
    >
      <HeroTile variants={item} />

      {courses.map((course) => (
        <CourseCard key={course.id} course={course} variants={item} />
      ))}

      <ActivityTile variants={item} />

      {error ? (
        <CourseStatusTile tone="error" message={error} variants={item} />
      ) : courses.length === 0 ? (
        <CourseStatusTile
          tone="empty"
          message="The courses table is reachable, but it does not have rows yet. Run the seed SQL or add course records in Supabase."
          variants={item}
        />
      ) : null}
    </motion.section>
  );
}
