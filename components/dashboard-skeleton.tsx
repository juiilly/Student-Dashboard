export function DashboardSkeleton() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] px-4 pb-28 pt-5 sm:px-6 md:pl-24 md:pr-6 lg:pl-28 xl:pl-32">
      <section
        aria-label="Loading dashboard"
        className="grid auto-rows-[minmax(182px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <article className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6 md:col-span-2 lg:row-span-2">
          <div className="h-7 w-44 animate-pulse rounded-full bg-white/10" />
          <div className="mt-8 h-12 w-4/5 animate-pulse rounded-md bg-white/10" />
          <div className="mt-4 h-5 w-3/5 animate-pulse rounded-md bg-white/10" />
          <div className="absolute bottom-6 left-6 right-6 grid gap-3 sm:grid-cols-3">
            <div className="h-24 animate-pulse rounded-lg bg-white/10" />
            <div className="h-24 animate-pulse rounded-lg bg-white/10" />
            <div className="h-24 animate-pulse rounded-lg bg-white/10" />
          </div>
        </article>
        {[0, 1, 2, 3].map((item) => (
          <article key={item} className="min-h-[220px] rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <div className="size-11 animate-pulse rounded-lg bg-white/10" />
            <div className="mt-6 h-6 w-4/5 animate-pulse rounded-md bg-white/10" />
            <div className="mt-20 h-2 animate-pulse rounded-full bg-white/10" />
          </article>
        ))}
        <article className="min-h-[220px] rounded-lg border border-white/10 bg-white/[0.045] p-5 md:col-span-2">
          <div className="h-5 w-32 animate-pulse rounded-md bg-white/10" />
          <div className="mt-8 grid grid-cols-14 gap-2">
            {Array.from({ length: 42 }, (_, index) => (
              <span key={index} className="aspect-square animate-pulse rounded-[5px] bg-white/10" />
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
