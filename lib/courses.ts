import { createClient } from "@supabase/supabase-js";
import type { Course } from "@/lib/types";

type CourseResult = {
  courses: Course[];
  error: string | null;
};

const fallbackCourses: Course[] = [
  {
    id: "fallback-react",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Atom",
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-ai",
    title: "AI Study Systems",
    progress: 58,
    icon_name: "BrainCircuit",
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-design",
    title: "Interface Motion Lab",
    progress: 86,
    icon_name: "Sparkles",
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-data",
    title: "Data Structures Sprint",
    progress: 41,
    icon_name: "Network",
    created_at: new Date().toISOString(),
  },
];

export async function fetchCourses(): Promise<CourseResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      courses: fallbackCourses,
      error:
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to fetch live course rows. Showing seeded preview data for now.",
    };
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data, error } = await supabase
    .from("courses")
    .select("id,title,progress,icon_name,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return {
      courses: fallbackCourses,
      error: `${error.message}. Showing local preview data so the layout remains usable.`,
    };
  }

  return {
    courses: data ?? [],
    error: null,
  };
}
