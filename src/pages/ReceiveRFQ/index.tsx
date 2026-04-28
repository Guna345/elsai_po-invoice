import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/Input';
import { RFQList } from './RFQList';
import { RFQDetailPanel } from './RFQDetailPanel';
import { mockRFQs } from '@/data/mock-rfqs';
import type { RFQ, RFQStatus } from '@/types/rfq';

/* ── Status filter tabs ── */
const STATUS_TABS: { label: string; value: RFQStatus | 'all' }[] = [
  { label: 'All',       value: 'all' },
  { label: 'New',       value: 'new' },
  { label: 'Viewed',    value: 'viewed' },
  { label: 'Responded', value: 'responded' },
  { label: 'Expired',   value: 'expired' },
];

/* Badge counts per status */
function useCounts(rfqs: RFQ[]) {
  return useMemo(() => {
    const counts: Record<string, number> = { all: rfqs.length };
    rfqs.forEach((r) => { counts[r.status] = (counts[r.status] ?? 0) + 1; });
    return counts;
  }, [rfqs]);
}

export default function ReceiveRFQPage() {
  const [search,      setSearch]      = useState('');
  const [activeTab,   setActiveTab]   = useState<RFQStatus | 'all'>('all');
  const [selectedRFQ, setSelectedRFQ] = useState<RFQ | null>(null);

  /* Simulate async states — flip these to test loading/error */
  const isLoading = false;
  const isError   = false;

  const counts = useCounts(mockRFQs);

  /* Client-side filter: status tab + search */
  const filtered = useMemo(() => {
    return mockRFQs.filter((rfq) => {
      const matchStatus = activeTab === 'all' || rfq.status === activeTab;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        rfq.id.toLowerCase().includes(q) ||
        rfq.product.toLowerCase().includes(q) ||
        rfq.requestorCompany.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [activeTab, search]);

  function handleSelectRFQ(rfq: RFQ) {
    setSelectedRFQ((prev) => (prev?.id === rfq.id ? null : rfq));
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* ── Main Content ── */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* ── Left: List Column ── */}
        <div className={`flex flex-col min-h-0 transition-all duration-300 ${selectedRFQ ? 'w-[55%]' : 'w-full'} p-6 gap-5`}>

          {/* Page Header */}
          <header className="flex-shrink-0">
            <h1 className="text-display font-bold text-primary-text leading-tight">RFQ Requests</h1>
            <p className="text-body text-secondary-text mt-1">
              View and respond to quotation requests
            </p>
          </header>

          {/* Search + Filter Row */}
          <div className="flex-shrink-0 flex flex-col gap-4">
            {/* Search bar */}
            <Input
              placeholder="Search by RFQ ID, product or company…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              iconLeft={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              }
            />

            {/* Status filter tabs */}
            <div className="flex items-center gap-1 border-b border-line-1">
              {STATUS_TABS.map((tab) => {
                const count = counts[tab.value] ?? 0;
                const isActive = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value)}
                    className={`
                      flex items-center gap-1.5 px-4 py-2.5 text-body font-medium border-b-2 -mb-px transition-colors
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40
                      ${isActive
                        ? 'border-primary text-primary'
                        : 'border-transparent text-secondary-text hover:text-primary-text'}
                    `}
                  >
                    {tab.label}
                    {count > 0 && (
                      <span className={`
                        inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-sm text-[11px] font-semibold
                        ${isActive ? 'bg-primary text-white' : 'bg-line-1 text-secondary-text'}
                      `}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RFQ Table */}
          <RFQList
            rfqs={filtered}
            selectedId={selectedRFQ?.id ?? null}
            onSelect={handleSelectRFQ}
            isLoading={isLoading}
            isError={isError}
          />
        </div>

        {/* ── Right: Detail Panel ── */}
        {selectedRFQ && (
          <div className="w-[45%] flex-shrink-0 border-l border-line-1 min-h-0 overflow-hidden flex flex-col">
            <RFQDetailPanel
              rfq={selectedRFQ}
              onClose={() => setSelectedRFQ(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

