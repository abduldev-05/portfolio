export function SkeletonLine({ width = 'w-full', height = 'h-4', className = '' }: { width?: string; height?: string; className?: string }) {
  return (
    <div className={`${width} ${height} rounded-lg bg-[#242219] border border-[#D4A843]/15 relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4A843]/15 to-transparent skeleton-shimmer" />
    </div>
  );
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`card-surface rounded-2xl p-6 space-y-4 bg-[#242219] border border-[#D4A843]/20 ${className}`}>
      <div className="flex items-start gap-3">
        <SkeletonLine width="w-8" height="h-3" />
      </div>
      <SkeletonLine width="w-3/4" height="h-6" />
      <SkeletonLine width="w-full" height="h-3" />
      <SkeletonLine width="w-5/6" height="h-3" />
      <div className="flex gap-2 pt-2">
        <SkeletonLine width="w-16" height="h-5" />
        <SkeletonLine width="w-16" height="h-5" />
        <SkeletonLine width="w-16" height="h-5" />
      </div>
    </div>
  );
}

export function SkeletonBlogCard({ className = '' }: { className?: string }) {
  return (
    <div className={`card-surface rounded-2xl p-6 space-y-4 bg-[#242219] border border-[#D4A843]/20 ${className}`}>
      <div className="flex gap-2">
        <SkeletonLine width="w-20" height="h-5" />
        <SkeletonLine width="w-16" height="h-5" />
      </div>
      <SkeletonLine width="w-full" height="h-7" />
      <SkeletonLine width="w-5/6" height="h-7" />
      <SkeletonLine width="w-full" height="h-3" />
      <SkeletonLine width="w-4/5" height="h-3" />
      <div className="flex justify-between pt-2">
        <SkeletonLine width="w-32" height="h-3" />
        <SkeletonLine width="w-4" height="h-4" />
      </div>
    </div>
  );
}