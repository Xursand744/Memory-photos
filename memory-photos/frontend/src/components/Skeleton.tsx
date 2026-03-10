export function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-[var(--color-sand)]/50 animate-pulse">
      <div className="aspect-[4/5] bg-[var(--color-sand)]" />
      <div className="p-4 space-y-2">
        <div className="h-4 rounded-lg bg-[var(--color-sand)] w-3/4" />
        <div className="h-3 rounded bg-[var(--color-sand)] w-1/2" />
      </div>
    </div>
  );
}

export function SkeletonGallery({ count = 6 }: { count?: number }) {
  return (
    <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonDetail() {
  return (
    <div className="max-w-2xl mx-auto animate-pulse">
      <div className="aspect-video rounded-2xl bg-[var(--color-sand)] mb-6" />
      <div className="h-8 rounded-lg bg-[var(--color-sand)] w-2/3 mb-4" />
      <div className="h-4 rounded bg-[var(--color-sand)] w-full mb-2" />
      <div className="h-4 rounded bg-[var(--color-sand)] w-4/5" />
    </div>
  );
}
