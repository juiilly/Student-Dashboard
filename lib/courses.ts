import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase-server";
import type { Course } from "@/lib/types";

type CourseResult = {
  courses: Course[];
  error: string | null;
};

export async function fetchCourses(): Promise<CourseResult> {
  const { client, error: configurationError } = createSupabaseServerClient();

  if (!client) {
    return {
      courses: [],
      error: configurationError,
    };
  }

  const { data, error } = await client
    .from("courses")
    .select("id,title,progress,icon_name,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return {
      courses: [],
      error: `Supabase query failed: ${error.message}`,
    };
  }

  return {
    courses: data ?? [],
    error: null,
  };
}
