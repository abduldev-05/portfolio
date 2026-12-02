import { SkeletonCard } from '@/components/ui/Primitives';

export default function BlogLoading() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-10">
        <div className="space-y-3 max-w-2xl">
          <div className="h-3 w-40 rounded-[var(--radius-inner)] bg-[var(--surface-card)]" />
          <div className="h-10 w-3/4 rounded-[var(--radius-inner)] bg-[var(--surface-card)]" />
          <div className="h-4 w-full rounded-[var(--radius-inner)] bg-[var(--surface-card)]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard variant="article" />
          <SkeletonCard variant="article" />
          <SkeletonCard variant="article" />
          <SkeletonCard variant="article" />
          <SkeletonCard variant="article" />
          <SkeletonCard variant="article" />
        </div>
      </div>
    </main>
  );
}
