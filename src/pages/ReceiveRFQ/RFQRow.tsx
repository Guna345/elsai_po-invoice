import { StatusBadge, PriorityBadge } from '@/components/ui/Badge';
import type { RFQ } from '@/types/rfq';

interface RFQRowProps {
  rfq: RFQ;
  isSelected: boolean;
  onClick: () => void;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export function RFQRow({ rfq, isSelected, onClick }: RFQRowProps) {
  return (
    <tr
      role="button"
      tabIndex={0}
      aria-selected={isSelected}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className={`
        group border-b border-line-1 cursor-pointer transition-colors duration-100
        focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40
        ${isSelected ? 'bg-bg-1' : 'bg-white hover:bg-bg-2'}
      `}
    >
      {/* RFQ ID */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="font-mono text-caption font-medium text-primary">{rfq.id}</span>
      </td>

      {/* Product + Priority */}
      <td className="px-6 py-4 min-w-[200px]">
        <div className="flex flex-col gap-1">
          <span className="text-body font-semibold text-primary-text line-clamp-1">{rfq.product}</span>
          <span className="text-caption text-secondary-text">{rfq.requestorCompany}</span>
        </div>
      </td>

      {/* Quantity */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-body text-primary-text font-medium">
          {rfq.quantity.toLocaleString()} <span className="text-secondary-text text-caption">{rfq.unit}</span>
        </span>
      </td>

      {/* Delivery Date */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-body text-primary-text">{formatDate(rfq.deliveryDate)}</span>
      </td>

      {/* Received Date */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-body text-secondary-text">{formatDate(rfq.receivedDate)}</span>
      </td>

      {/* Priority */}
      <td className="px-6 py-4 whitespace-nowrap">
        <PriorityBadge priority={rfq.priority} />
      </td>

      {/* Status */}
      <td className="px-6 py-4 whitespace-nowrap">
        <StatusBadge status={rfq.status} />
      </td>

      {/* Chevron */}
      <td className="px-4 py-4">
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`transition-colors ${isSelected ? 'text-primary' : 'text-line-1 group-hover:text-secondary-text'}`}
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </td>
    </tr>
  );
}
