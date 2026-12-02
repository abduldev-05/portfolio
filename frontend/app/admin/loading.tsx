import { SkeletonCard } from '@/components/ui/Primitives';

export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-8">
        <div className="h-9 w-56 rounded-[var(--radius-inner)] bg-[var(--surface-card)]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
          <SkeletonCard variant="metric" />
        </div>
      </div>
    </main>
  );
}
