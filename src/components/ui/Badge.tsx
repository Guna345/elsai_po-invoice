import type { RFQPriority, RFQStatus } from '@/types/rfq';

/* ── Status Badge ── */
const statusConfig: Record<RFQStatus, { label: string; className: string }> = {
  new:       { label: 'New',       className: 'bg-[#f0ebff] text-primary border border-primary/20' },
  viewed:    { label: 'Viewed',    className: 'bg-[#f4f4f6] text-secondary-text border border-line-1' },
  responded: { label: 'Responded', className: 'bg-[#edfae9] text-success border border-success/20' },
  expired:   { label: 'Expired',   className: 'bg-[#fdeaea] text-error border border-error/20' },
};

interface StatusBadgeProps {
  status: RFQStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = statusConfig[status];
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-lg text-caption font-semibold ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70" />
      {label}
    </span>
  );
}

/* ── Priority Badge ── */
const priorityConfig: Record<RFQPriority, { label: string; className: string }> = {
  high:   { label: 'High',   className: 'bg-[#fff3e0] text-[#e07b00] border border-[#e07b00]/20' },
  medium: { label: 'Medium', className: 'bg-[#e8f4ff] text-accent-blue border border-accent-blue/20' },
  low:    { label: 'Low',    className: 'bg-[#f4f4f6] text-secondary-text border border-line-1' },
};

interface PriorityBadgeProps {
  priority: RFQPriority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { label, className } = priorityConfig[priority];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-caption font-medium ${className}`}>
      {label}
    </span>
  );
}
