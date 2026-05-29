import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardShell />
    </Suspense>
  );
}
