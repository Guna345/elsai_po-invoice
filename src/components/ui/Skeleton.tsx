interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse bg-line-1 rounded-md ${className}`} />
  );
}

/* Pre-built skeleton for one RFQ table row */
export function RFQRowSkeleton() {
  return (
    <div className="flex items-center gap-5 px-6 py-4 border-b border-line-1">
      <Skeleton className="w-28 h-4" />
      <Skeleton className="flex-1 h-4" />
      <Skeleton className="w-16 h-4" />
      <Skeleton className="w-24 h-4" />
      <Skeleton className="w-24 h-4" />
      <Skeleton className="w-20 h-6 rounded-lg" />
    </div>
  );
}
