import { AnimatedBentoGrid } from "@/components/animated-bento-grid";
import { Sidebar } from "@/components/sidebar";
import { fetchCourses } from "@/lib/courses";

export async function DashboardShell() {
  const result = await fetchCourses();

  return (
    <div className="min-h-screen bg-transparent text-slate-50">
      <Sidebar />
      <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-6 px-4 pb-28 pt-5 sm:px-6 md:pl-24 md:pr-6 lg:pl-80 xl:pl-96">
        <AnimatedBentoGrid courses={result.courses} error={result.error} />
      </main>
    </div>
  );
}
