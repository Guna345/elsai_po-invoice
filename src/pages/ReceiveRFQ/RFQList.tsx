import { RFQRow } from './RFQRow';
import { RFQRowSkeleton } from '@/components/ui/Skeleton';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import type { RFQ } from '@/types/rfq';

interface RFQListProps {
  rfqs: RFQ[];
  selectedId: string | null;
  onSelect: (rfq: RFQ) => void;
  isLoading: boolean;
  isError: boolean;
}

const TABLE_HEADERS = [
  { key: 'id',       label: 'RFQ ID' },
  { key: 'product',  label: 'Product / Company' },
  { key: 'qty',      label: 'Quantity' },
  { key: 'delivery', label: 'Delivery Date' },
  { key: 'received', label: 'Received' },
  { key: 'priority', label: 'Priority' },
  { key: 'status',   label: 'Status' },
  { key: 'action',   label: '' },
];

export function RFQList({ rfqs, selectedId, onSelect, isLoading, isError }: RFQListProps) {
  return (
    <div className="flex flex-col flex-1 min-h-0 overflow-hidden rounded-lg border border-line-1 bg-white">

      {/* Table wrapper — scrolls horizontally on small screens */}
      <div className="overflow-auto flex-1">
        <table className="w-full min-w-[820px] border-collapse">

          {/* ── Table Head ── */}
          <thead className="sticky top-0 z-10 bg-bg-1 border-b border-line-1">
            <tr>
              {TABLE_HEADERS.map((h) => (
                <th
                  key={h.key}
                  scope="col"
                  className="px-6 py-3 text-left text-caption font-semibold text-secondary-text whitespace-nowrap"
                >
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* ── Table Body ── */}
          <tbody>
            {isLoading && Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-line-1">
                <td colSpan={8} className="p-0">
                  <RFQRowSkeleton />
                </td>
              </tr>
            ))}

            {!isLoading && !isError && rfqs.map((rfq) => (
              <RFQRow
                key={rfq.id}
                rfq={rfq}
                isSelected={selectedId === rfq.id}
                onClick={() => onSelect(rfq)}
              />
            ))}
          </tbody>
        </table>

        {/* Full-width states (no table rows) */}
        {!isLoading && isError && <ErrorState />}
        {!isLoading && !isError && rfqs.length === 0 && <EmptyState />}
      </div>

      {/* ── Table Footer ── */}
      {!isLoading && !isError && rfqs.length > 0 && (
        <div className="flex-shrink-0 px-6 py-3 border-t border-line-1 bg-bg-2">
          <span className="text-caption text-secondary-text">
            Showing <span className="font-semibold text-primary-text">{rfqs.length}</span> RFQ{rfqs.length !== 1 ? 's' : ''}
          </span>
        </div>
      )}
    </div>
  );
}
