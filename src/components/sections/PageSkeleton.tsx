export default function PageSkeleton() {
  return (
    <div aria-busy="true">
      <section className="relative overflow-hidden bg-ink pb-20 pt-20 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="container-x relative flex flex-col items-center gap-6">
          <div className="h-8 w-56 animate-pulse rounded-full bg-white/10" />
          <div className="h-14 w-full max-w-2xl animate-pulse rounded-2xl bg-white/10" />
          <div className="h-5 w-full max-w-xl animate-pulse rounded-full bg-white/5" />
        </div>
      </section>
      <div className="container-x space-y-4 py-24">
        <div className="h-64 animate-pulse rounded-[32px] bg-mist" />
        <div className="h-6 w-2/3 animate-pulse rounded-full bg-mist" />
        <div className="h-6 w-1/2 animate-pulse rounded-full bg-mist" />
      </div>
    </div>
  );
}
