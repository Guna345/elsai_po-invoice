import { Link } from 'react-router-dom';
import { mockRFQs } from '@/data/mock-rfqs';
import { mockPOs } from '@/data/mock-pos';
import { mockInvoices } from '@/data/mock-invoices';
import { StatusBadge } from '@/components/ui/Badge';

function fmt(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ── Summary Card ── */
function SummaryCard({
  label, value, sub, accent, to,
}: { label: string; value: string | number; sub: string; accent: string; to: string }) {
  return (
    <Link to={to} className="block group">
      <div className="bg-white rounded-lg border border-line-1 p-5 hover:border-primary/30 hover:shadow-sm transition-all">
        <div className={`inline-flex items-center justify-center w-9 h-9 rounded-md mb-4 ${accent}`}>
          <span className="text-heading font-bold">{typeof value === 'number' ? value : value[0]}</span>
        </div>
        <p className="text-display font-bold text-primary-text leading-none">{value}</p>
        <p className="text-caption text-secondary-text mt-1">{label}</p>
        <p className="text-caption text-secondary-text/70 mt-1">{sub}</p>
      </div>
    </Link>
  );
}

/* ── Activity Row ── */
function ActivityRow({ icon, title, sub, time, color }: {
  icon: string; title: string; sub: string; time: string; color: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-line-1 last:border-0">
      <div className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 text-body ${color}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-body font-medium text-primary-text">{title}</p>
        <p className="text-caption text-secondary-text truncate">{sub}</p>
      </div>
      <span className="text-caption text-secondary-text whitespace-nowrap flex-shrink-0">{time}</span>
    </div>
  );
}

export default function DashboardPage() {
  const newRFQs      = mockRFQs.filter(r => r.status === 'new').length;
  const activePOs    = mockPOs.filter(p => p.status !== 'cancelled').length;
  const pendingInvs  = mockInvoices.filter(i => i.paymentStatus !== 'completed').length;
  const totalRevenue = mockInvoices.filter(i => i.paymentStatus === 'completed')
                         .reduce((s, i) => s + i.total, 0);

  return (
    <div className="p-8 max-w-[1200px]">

      {/* ── Page Header ── */}
      <header className="mb-8">
        <h1 className="text-display font-bold text-primary-text">Dashboard</h1>
        <p className="text-body text-secondary-text mt-1">
          Welcome back — here's your procurement overview.
        </p>
      </header>

      {/* ── Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <SummaryCard label="New RFQs"         value={newRFQs}               sub="Awaiting your response"   accent="bg-bg-1 text-primary"      to="/rfqs" />
        <SummaryCard label="Active POs"        value={activePOs}             sub="Purchase orders in progress" accent="bg-[#e8f4ff] text-accent-blue" to="/purchase-orders" />
        <SummaryCard label="Pending Invoices"  value={pendingInvs}           sub="Awaiting payment"         accent="bg-[#fff3e0] text-[#e07b00]" to="/invoices" />
        <SummaryCard label="Revenue Received"  value={fmt(totalRevenue)}     sub="Paid invoices"            accent="bg-[#edfae9] text-success"   to="/status" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Recent RFQs ── */}
        <div className="bg-white rounded-lg border border-line-1">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line-1">
            <h2 className="text-heading font-semibold text-primary-text">Recent RFQs</h2>
            <Link to="/rfqs" className="text-caption font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-line-1">
            {mockRFQs.slice(0, 4).map(r => (
              <div key={r.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex-1 min-w-0">
                  <p className="text-body font-medium text-primary-text truncate">{r.product}</p>
                  <p className="text-caption text-secondary-text font-mono">{r.id}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Recent Activity ── */}
        <div className="bg-white rounded-lg border border-line-1">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line-1">
            <h2 className="text-heading font-semibold text-primary-text">Recent Activity</h2>
          </div>
          <div className="px-5">
            <ActivityRow icon="📩" title="New RFQ Received"    sub="RFQ-2024-0091 — Stainless Steel Bolts"       time={fmtDate('2024-07-18')} color="bg-bg-1" />
            <ActivityRow icon="📋" title="PO Issued"           sub="PO-2024-0044 — BuildCore Industries"         time={fmtDate('2024-07-26')} color="bg-[#e8f4ff]" />
            <ActivityRow icon="✅" title="Invoice Approved"    sub="INV-2024-0021 — ₹1,29,800"                  time={fmtDate('2024-08-20')} color="bg-[#edfae9]" />
            <ActivityRow icon="💰" title="Payment Completed"   sub="INV-2024-0021 transferred to account"       time={fmtDate('2024-08-28')} color="bg-[#fff3e0]" />
          </div>
        </div>

        {/* ── PO Status Summary ── */}
        <div className="bg-white rounded-lg border border-line-1">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line-1">
            <h2 className="text-heading font-semibold text-primary-text">Purchase Orders</h2>
            <Link to="/purchase-orders" className="text-caption font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-line-1">
            {mockPOs.map(po => (
              <div key={po.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex-1 min-w-0">
                  <p className="text-body font-medium text-primary-text truncate">{po.product}</p>
                  <p className="text-caption text-secondary-text font-mono">{po.id} · {po.rfqId}</p>
                </div>
                <div className="text-right">
                  <p className="text-body font-semibold text-primary-text">{fmt(po.grandTotal)}</p>
                  <POStatusPill status={po.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Invoice Status ── */}
        <div className="bg-white rounded-lg border border-line-1">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line-1">
            <h2 className="text-heading font-semibold text-primary-text">Invoices</h2>
            <Link to="/invoices" className="text-caption font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-line-1">
            {mockInvoices.map(inv => (
              <div key={inv.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex-1 min-w-0">
                  <p className="text-body font-medium text-primary-text">{inv.invoiceNumber}</p>
                  <p className="text-caption text-secondary-text font-mono">{inv.poId}</p>
                </div>
                <div className="text-right">
                  <p className="text-body font-semibold text-primary-text">{fmt(inv.total)}</p>
                  <InvoiceStatusPill status={inv.paymentStatus} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function POStatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    sent:      'bg-[#e8f4ff] text-accent-blue',
    accepted:  'bg-bg-1 text-primary',
    delivered: 'bg-[#edfae9] text-success',
    cancelled: 'bg-[#fdeaea] text-error',
  };
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-sm text-caption font-semibold capitalize ${map[status] ?? ''}`}>
      {status}
    </span>
  );
}

function InvoiceStatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending:    'bg-[#fff3e0] text-[#e07b00]',
    processing: 'bg-bg-1 text-primary',
    completed:  'bg-[#edfae9] text-success',
    overdue:    'bg-[#fdeaea] text-error',
  };
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-sm text-caption font-semibold capitalize ${map[status] ?? ''}`}>
      {status}
    </span>
  );
}
