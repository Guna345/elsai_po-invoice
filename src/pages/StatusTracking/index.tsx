import { mockRFQs } from '@/data/mock-rfqs';
import { mockPOs } from '@/data/mock-pos';
import { mockInvoices } from '@/data/mock-invoices';
import type { RFQStatus } from '@/types/rfq';
import type { POStatus } from '@/types/po';
import type { InvoiceStatus, PaymentStatus } from '@/types/invoice';

function fmt(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ── Progress Step ── */
type StepState = 'done' | 'active' | 'pending';
function ProgressStep({ label, state, isLast }: { label: string; state: StepState; isLast?: boolean }) {
  const dotClass =
    state === 'done'   ? 'bg-success border-success text-white' :
    state === 'active' ? 'bg-primary border-primary text-white' :
                         'bg-white border-line-1 text-secondary-text';
  const lineClass = state === 'done' ? 'bg-success' : 'bg-line-1';
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center">
        <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${dotClass}`}>
          {state === 'done' && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {state === 'active' && <div className="w-2 h-2 rounded-full bg-white" />}
        </div>
        {!isLast && <div className={`h-0.5 w-16 md:w-24 ${lineClass}`} />}
      </div>
      <span className={`text-caption font-medium text-center max-w-[70px] leading-tight
        ${state === 'done' ? 'text-success' : state === 'active' ? 'text-primary' : 'text-secondary-text'}`}>
        {label}
      </span>
    </div>
  );
}

/* ── RFQ Status steps ── */
function rfqSteps(status: RFQStatus): StepState[] {
  const order: RFQStatus[] = ['new', 'viewed', 'responded'];
  const idx = order.indexOf(status);
  return order.map((_, i) => i < idx ? 'done' : i === idx ? 'active' : 'pending');
}

/* ── PO Status steps ── */
function poSteps(status: POStatus): StepState[] {
  const order: POStatus[] = ['sent', 'accepted', 'delivered'];
  const idx = order.indexOf(status);
  return order.map((_, i) => i < idx ? 'done' : i === idx ? 'active' : 'pending');
}

/* ── Invoice Status steps ── */
function invSteps(status: InvoiceStatus, pay: PaymentStatus): StepState[] {
  const invOrder: InvoiceStatus[] = ['draft', 'submitted', 'under_review', 'approved'];
  const invIdx = invOrder.indexOf(status);
  const invStates = invOrder.map((_, i) => i < invIdx ? 'done' : i === invIdx ? 'active' : 'pending') as StepState[];

  const payState: StepState = pay === 'completed' ? 'done' : pay === 'processing' ? 'active' : 'pending';
  return [...invStates, payState];
}

/* ── Unified Track Card ── */
function TrackCard({ title, sub, meta, children }: {
  title: string; sub: string; meta: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg border border-line-1 p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="font-mono text-caption font-medium text-primary">{title}</p>
          <p className="text-body font-semibold text-primary-text mt-0.5">{sub}</p>
        </div>
        <span className="text-caption text-secondary-text">{meta}</span>
      </div>
      {children}
    </div>
  );
}

/* ── Summary Pill ── */
function Pill({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className={`flex flex-col items-center justify-center p-4 rounded-lg border ${color} min-w-[100px]`}>
      <span className="text-display font-bold leading-none">{value}</span>
      <span className="text-caption mt-1.5 text-center">{label}</span>
    </div>
  );
}

export default function StatusTrackingPage() {
  const totalPaid = mockInvoices.filter(i => i.paymentStatus === 'completed').reduce((s, i) => s + i.total, 0);

  return (
    <div className="p-8 max-w-[1100px]">

      <header className="mb-8">
        <h1 className="text-display font-bold text-primary-text">Status Tracker</h1>
        <p className="text-body text-secondary-text mt-1">
          Unified view of your RFQs, Purchase Orders, Invoices, and Payments.
        </p>
      </header>

      {/* ── Summary Metrics ── */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Pill label="Total RFQs"    value={mockRFQs.length}    color="border-line-1 text-primary-text" />
        <Pill label="Active POs"    value={mockPOs.length}     color="border-accent-blue/20 text-accent-blue bg-[#e8f4ff]" />
        <Pill label="Invoices"      value={mockInvoices.length} color="border-primary/20 text-primary bg-bg-1" />
        <Pill label="Revenue"       value={fmt(totalPaid)}     color="border-success/20 text-success bg-[#edfae9]" />
      </div>

      {/* ── RFQ Tracking ── */}
      <section className="mb-6">
        <h2 className="text-heading font-semibold text-primary-text mb-4">RFQ Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockRFQs.filter(r => r.status !== 'expired').map(rfq => {
            const [s0, s1, s2] = rfqSteps(rfq.status);
            return (
              <TrackCard key={rfq.id} title={rfq.id} sub={rfq.product} meta={`Deadline: ${fmtDate(rfq.responseDeadline)}`}>
                <div className="flex items-start gap-0">
                  <ProgressStep label="Received" state={s0} />
                  <ProgressStep label="Viewed"   state={s1} />
                  <ProgressStep label="Responded" state={s2} isLast />
                </div>
              </TrackCard>
            );
          })}
          {/* Expired RFQs as grey row */}
          {mockRFQs.filter(r => r.status === 'expired').map(rfq => (
            <div key={rfq.id}
              className="bg-white rounded-lg border border-line-1 p-5 flex items-center justify-between opacity-60">
              <div>
                <p className="font-mono text-caption font-medium text-secondary-text">{rfq.id}</p>
                <p className="text-body text-primary-text">{rfq.product}</p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-lg text-caption font-semibold bg-[#fdeaea] text-error border border-error/20">
                <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70" /> Expired
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PO Tracking ── */}
      <section className="mb-6">
        <h2 className="text-heading font-semibold text-primary-text mb-4">Purchase Order Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockPOs.map(po => {
            const [s0, s1, s2] = poSteps(po.status);
            return (
              <TrackCard key={po.id} title={po.id} sub={po.product} meta={fmt(po.grandTotal)}>
                <div className="flex items-start gap-0">
                  <ProgressStep label="PO Sent"    state={s0} />
                  <ProgressStep label="Accepted"   state={s1} />
                  <ProgressStep label="Delivered"  state={s2} isLast />
                </div>
              </TrackCard>
            );
          })}
        </div>
      </section>

      {/* ── Invoice + Payment Tracking ── */}
      <section>
        <h2 className="text-heading font-semibold text-primary-text mb-4">Invoice & Payment Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockInvoices.map(inv => {
            const steps = invSteps(inv.status, inv.paymentStatus);
            const labels = ['Draft', 'Submitted', 'In Review', 'Approved', 'Paid'];
            return (
              <TrackCard key={inv.id}
                title={inv.invoiceNumber}
                sub={`${inv.poId} — ${fmt(inv.total)}`}
                meta={inv.paymentDate ? `Paid: ${fmtDate(inv.paymentDate)}` : `Due: ${fmtDate(inv.dueDate)}`}>
                <div className="flex items-start flex-wrap gap-y-3">
                  {steps.map((state, i) => (
                    <ProgressStep key={i} label={labels[i]} state={state} isLast={i === steps.length - 1} />
                  ))}
                </div>
              </TrackCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
