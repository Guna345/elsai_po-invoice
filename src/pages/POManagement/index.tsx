import { useState } from 'react';
import { mockPOs } from '@/data/mock-pos';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RFQRowSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import type { PO, POStatus } from '@/types/po';

const isLoading = false;

function fmt(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

const STATUS_CONFIG: Record<POStatus, { label: string; className: string }> = {
  sent:      { label: 'Sent',      className: 'bg-[#e8f4ff] text-accent-blue border border-accent-blue/20' },
  accepted:  { label: 'Accepted',  className: 'bg-bg-1 text-primary border border-primary/20' },
  delivered: { label: 'Delivered', className: 'bg-[#edfae9] text-success border border-success/20' },
  cancelled: { label: 'Cancelled', className: 'bg-[#fdeaea] text-error border border-error/20' },
};

function POStatusBadge({ status }: { status: POStatus }) {
  const { label, className } = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-lg text-caption font-semibold ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70" />
      {label}
    </span>
  );
}

/* ── Detail Panel ── */
function PODetailPanel({ po, onClose, onAccept }: { po: PO; onClose: () => void; onAccept: (id: string) => void }) {
  const canAccept = po.status === 'sent';
  return (
    <div className="flex flex-col h-full bg-white border-l border-line-1">
      {/* Header */}
      <div className="flex items-start justify-between px-6 py-5 border-b border-line-1 flex-shrink-0">
        <div>
          <span className="font-mono text-caption font-medium text-primary">{po.id}</span>
          <h2 className="text-heading font-semibold text-primary-text mt-0.5">{po.product}</h2>
          <div className="mt-2"><POStatusBadge status={po.status} /></div>
        </div>
        <button onClick={onClose} aria-label="Close"
          className="p-1.5 rounded-md text-secondary-text hover:text-primary-text hover:bg-bg-1 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        {/* Basic */}
        <section className="px-6 py-5 border-b border-line-1">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">PO Details</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {[
              ['PO ID', po.id],
              ['RFQ Reference', po.rfqId],
              ['Buyer', po.buyerName],
              ['Company', po.buyerCompany],
              ['Issue Date', fmtDate(po.issueDate)],
              ['Delivery Date', fmtDate(po.deliveryDate)],
            ].map(([l, v]) => (
              <div key={l} className="flex flex-col gap-0.5">
                <span className="text-caption text-secondary-text">{l}</span>
                <span className="text-body font-medium text-primary-text">{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Terms */}
        <section className="px-6 py-5 border-b border-line-1">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">Terms</h3>
          <div className="flex flex-col gap-3">
            <div><span className="text-caption text-secondary-text block">Delivery Terms</span>
              <span className="text-body font-medium text-primary-text">{po.deliveryTerms}</span></div>
            <div><span className="text-caption text-secondary-text block">Delivery Location</span>
              <span className="text-body font-medium text-primary-text">{po.deliveryLocation}</span></div>
            <div><span className="text-caption text-secondary-text block">Payment Terms</span>
              <span className="text-body font-medium text-primary-text">{po.paymentTerms}</span></div>
          </div>
        </section>

        {/* Line Items */}
        <section className="px-6 py-5 border-b border-line-1">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">
            Line Items
          </h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-1">
                {['Description', 'Qty', 'Unit Price', 'Tax', 'Total'].map(h => (
                  <th key={h} className="px-3 py-2 text-caption font-semibold text-secondary-text">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {po.lineItems.map(item => (
                <tr key={item.id} className="border-t border-line-1">
                  <td className="px-3 py-3 text-body text-primary-text">{item.description}</td>
                  <td className="px-3 py-3 text-body text-primary-text whitespace-nowrap">{item.quantity.toLocaleString()} {item.unit}</td>
                  <td className="px-3 py-3 text-body text-primary-text whitespace-nowrap">{fmt(item.unitPrice)}</td>
                  <td className="px-3 py-3 text-body text-primary-text">{item.tax}%</td>
                  <td className="px-3 py-3 text-body font-semibold text-primary-text whitespace-nowrap">{fmt(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Totals */}
          <div className="mt-4 flex flex-col gap-2 items-end border-t border-line-1 pt-4">
            <div className="flex gap-8">
              <span className="text-body text-secondary-text">Subtotal</span>
              <span className="text-body text-primary-text font-medium">{fmt(po.subtotal)}</span>
            </div>
            <div className="flex gap-8">
              <span className="text-body text-secondary-text">Tax</span>
              <span className="text-body text-primary-text font-medium">{fmt(po.taxTotal)}</span>
            </div>
            <div className="flex gap-8 border-t border-line-1 pt-2">
              <span className="text-heading font-semibold text-primary-text">Grand Total</span>
              <span className="text-heading font-bold text-primary">{fmt(po.grandTotal)}</span>
            </div>
          </div>
        </section>

        {po.notes && (
          <section className="px-6 py-5">
            <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-3">Notes</h3>
            <p className="text-body text-primary-text">{po.notes}</p>
          </section>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-6 py-4 border-t border-line-1 bg-white flex flex-col gap-3">
        <Button variant="primary" size="lg" className="w-full justify-center"
          disabled={!canAccept} onClick={() => onAccept(po.id)}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          }>
          {canAccept ? 'Accept PO' : po.status === 'accepted' ? 'PO Accepted' : 'PO ' + po.status}
        </Button>
        <Button variant="ghost" size="md" className="w-full justify-center"
          icon={
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          }>
          Download PO
        </Button>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function POManagementPage() {
  const [pos, setPOs]           = useState(mockPOs);
  const [search, setSearch]     = useState('');
  const [selected, setSelected] = useState<PO | null>(null);

  const filtered = pos.filter(p =>
    !search ||
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.rfqId.toLowerCase().includes(search.toLowerCase()) ||
    p.product.toLowerCase().includes(search.toLowerCase())
  );

  function handleAccept(id: string) {
    setPOs(prev => prev.map(p => p.id === id ? { ...p, status: 'accepted' as POStatus } : p));
    setSelected(prev => prev?.id === id ? { ...prev, status: 'accepted' as POStatus } : prev);
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className={`flex flex-1 min-h-0 overflow-hidden`}>
        {/* ── List Panel ── */}
        <div className={`flex flex-col min-h-0 transition-all duration-300 p-6 gap-5 ${selected ? 'w-[55%]' : 'w-full'}`}>

          <header>
            <h1 className="text-display font-bold text-primary-text">Purchase Orders</h1>
            <p className="text-body text-secondary-text mt-1">Review and accept purchase orders from buyers.</p>
          </header>

          <Input
            placeholder="Search by PO ID, RFQ ID or product…"
            value={search} onChange={e => setSearch(e.target.value)}
            iconLeft={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            }
          />

          {/* Table */}
          <div className="flex-1 min-h-0 overflow-hidden rounded-lg border border-line-1 bg-white">
            <div className="overflow-auto h-full">
              <table className="w-full min-w-[700px] border-collapse">
                <thead className="sticky top-0 bg-bg-1 border-b border-line-1 z-10">
                  <tr>
                    {['PO ID', 'RFQ ID', 'Product', 'Amount', 'Delivery', 'Status', ''].map(h => (
                      <th key={h} className="px-5 py-3 text-left text-caption font-semibold text-secondary-text whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {isLoading && Array.from({ length: 3 }).map((_, i) => (
                    <tr key={i}><td colSpan={7} className="p-0"><RFQRowSkeleton /></td></tr>
                  ))}
                  {!isLoading && filtered.map(po => (
                    <tr key={po.id}
                      onClick={() => setSelected(s => s?.id === po.id ? null : po)}
                      className={`border-b border-line-1 cursor-pointer transition-colors
                        ${selected?.id === po.id ? 'bg-bg-1' : 'hover:bg-bg-2'}`}>
                      <td className="px-5 py-4">
                        <span className="font-mono text-caption font-medium text-primary">{po.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-caption text-secondary-text">{po.rfqId}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-body font-semibold text-primary-text">{po.product}</p>
                          <p className="text-caption text-secondary-text">{po.buyerCompany}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-body font-semibold text-primary-text">{fmt(po.grandTotal)}</span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-body text-primary-text">{fmtDate(po.deliveryDate)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <POStatusBadge status={po.status} />
                      </td>
                      <td className="px-4 py-4">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                          className={selected?.id === po.id ? 'text-primary' : 'text-line-1'}>
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!isLoading && filtered.length === 0 && <EmptyState title="No purchase orders" description="No POs match your search." />}
            </div>
            {filtered.length > 0 && (
              <div className="px-5 py-3 border-t border-line-1 bg-bg-2">
                <span className="text-caption text-secondary-text">
                  Showing <span className="font-semibold text-primary-text">{filtered.length}</span> PO{filtered.length !== 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Detail Panel ── */}
        {selected && (
          <div className="w-[45%] flex-shrink-0 border-l border-line-1 min-h-0 overflow-hidden flex flex-col">
            <PODetailPanel po={selected} onClose={() => setSelected(null)} onAccept={handleAccept} />
          </div>
        )}
      </div>
    </div>
  );
}
