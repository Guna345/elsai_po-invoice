import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { mockPOs } from '@/data/mock-pos';
import { mockInvoices } from '@/data/mock-invoices';

function fmt(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <label className="text-caption font-medium text-primary-text flex items-center gap-1">
      {label}{required && <span className="text-error">*</span>}
    </label>
  );
}

function FileUpload({ file, onFile }: { file: File | null; onFile: (f: File) => void }) {
  const [drag, setDrag] = useState(false);
  return (
    <label
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
      className={`flex flex-col items-center justify-center gap-3 p-8 rounded-md border-2 border-dashed
        cursor-pointer transition-colors
        ${drag ? 'border-primary bg-bg-1' : 'border-line-1 bg-bg-2 hover:border-primary/40 hover:bg-bg-1'}`}
    >
      <input type="file" accept=".pdf" className="sr-only"
        onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
      {file ? (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-[#fdeaea] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-error">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div>
            <p className="text-body font-medium text-primary-text">{file.name}</p>
            <p className="text-caption text-secondary-text">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
        </div>
      ) : (
        <>
          <div className="w-12 h-12 rounded-lg bg-bg-1 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-body font-medium text-primary-text">
              Drop invoice PDF here or <span className="text-primary">browse</span>
            </p>
            <p className="text-caption text-secondary-text mt-1">PDF only, max 10 MB</p>
          </div>
        </>
      )}
    </label>
  );
}

interface FormState {
  poId: string; invoiceNumber: string;
  amount: string; tax: string;
  issueDate: string; dueDate: string;
  notes: string; file: File | null;
}
type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.poId)           e.poId = 'PO reference is required.';
  if (!f.invoiceNumber)  e.invoiceNumber = 'Invoice number is required.';
  if (!f.amount)         e.amount = 'Amount is required.';
  else if (isNaN(+f.amount) || +f.amount <= 0) e.amount = 'Enter a valid amount.';
  if (!f.issueDate)      e.issueDate = 'Issue date is required.';
  if (!f.dueDate)        e.dueDate = 'Due date is required.';
  if (!f.file)           e.file = 'Please upload your invoice PDF.';
  return e;
}

export default function InvoiceSubmitPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    poId: '', invoiceNumber: '', amount: '', tax: '18',
    issueDate: '', dueDate: '', notes: '', file: null,
  });
  const [errors, setErrors]       = useState<Errors>({});
  const [submitted, setSubmitted]  = useState(false);

  function set(key: keyof FormState, value: string | File | null) {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  }

  const selectedPO  = mockPOs.find(p => p.id === form.poId);
  const amount      = parseFloat(form.amount) || 0;
  const tax         = parseFloat(form.tax) || 0;
  const taxAmt      = amount * (tax / 100);
  const total       = amount + taxAmt;

  function handleSubmit() {
    const e = validate(form);
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
    setTimeout(() => navigate('/status'), 2200);
  }

  if (submitted) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] gap-5">
        <div className="w-16 h-16 rounded-lg bg-[#edfae9] flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="text-heading font-semibold text-primary-text">Invoice Submitted!</h2>
        <p className="text-body text-secondary-text text-center max-w-sm">
          Your invoice has been submitted for review. You'll be notified once it's approved.
        </p>
        <p className="text-caption text-secondary-text">Redirecting to Status Tracker…</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1000px]">
      <header className="mb-8">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-caption text-secondary-text hover:text-primary-text mb-3 transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
        <h1 className="text-display font-bold text-primary-text">Submit Invoice</h1>
        <p className="text-body text-secondary-text mt-1">
          Upload your invoice and link it to the corresponding Purchase Order.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Left: Form ── */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* PO Reference */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-5">PO Reference</h2>
            <div className="flex flex-col gap-1 mb-4">
              <FieldLabel label="Select Purchase Order" required />
              <select value={form.poId} onChange={e => set('poId', e.target.value)}
                className={`w-full px-4 py-2.5 rounded-md border bg-textfield-bg text-body text-primary-text
                  focus:outline-none focus:border-secondary transition-colors appearance-none
                  ${errors.poId ? 'border-error' : 'border-line-1'}`}>
                <option value="">— Select a PO —</option>
                {mockPOs.filter(p => p.status !== 'cancelled').map(p => (
                  <option key={p.id} value={p.id}>{p.id} — {p.product} ({fmt(p.grandTotal)})</option>
                ))}
              </select>
              {errors.poId && <span className="text-caption text-error">{errors.poId}</span>}
            </div>

            {/* PO Preview */}
            {selectedPO && (
              <div className="bg-bg-1 rounded-md border border-primary/15 p-4">
                <p className="text-caption font-semibold text-primary mb-3">PO Preview</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {[
                    ['PO Amount', fmt(selectedPO.grandTotal)],
                    ['Delivery Date', fmtDate(selectedPO.deliveryDate)],
                    ['Payment Terms', selectedPO.paymentTerms],
                    ['Buyer', selectedPO.buyerCompany],
                  ].map(([l, v]) => (
                    <div key={l}>
                      <span className="text-caption text-secondary-text">{l}</span>
                      <p className="text-body font-medium text-primary-text">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Invoice File */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-1">Invoice Document</h2>
            <p className="text-caption text-secondary-text mb-5">Upload your official invoice as a PDF.</p>
            <FileUpload file={form.file} onFile={f => set('file', f)} />
            {errors.file && <span className="text-caption text-error mt-2 block">{errors.file}</span>}
          </div>

          {/* Invoice Details */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-5">Invoice Details</h2>
            <div className="grid grid-cols-2 gap-5">
              <div className="col-span-2 flex flex-col gap-1">
                <FieldLabel label="Invoice Number" required />
                <Input placeholder="e.g. SUP-INV-2024-022"
                  value={form.invoiceNumber} onChange={e => set('invoiceNumber', e.target.value)}
                  error={errors.invoiceNumber} />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Invoice Amount (₹)" required />
                <Input type="number" min="0" placeholder="0.00"
                  value={form.amount} onChange={e => set('amount', e.target.value)}
                  error={errors.amount} />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Tax (%)" />
                <Input type="number" min="0" max="100" placeholder="18"
                  value={form.tax} onChange={e => set('tax', e.target.value)} />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Issue Date" required />
                <Input type="date"
                  value={form.issueDate} onChange={e => set('issueDate', e.target.value)}
                  error={errors.issueDate} />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Due Date" required />
                <Input type="date"
                  value={form.dueDate} onChange={e => set('dueDate', e.target.value)}
                  error={errors.dueDate} />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-4">Notes</h2>
            <textarea rows={3} placeholder="Additional notes, bank details, references…"
              value={form.notes} onChange={e => set('notes', e.target.value)}
              className="w-full px-4 py-2.5 rounded-md border border-line-1 bg-textfield-bg text-body
                text-primary-text placeholder:text-secondary-text resize-none
                focus:outline-none focus:border-secondary transition-colors" />
          </div>
        </div>

        {/* ── Right: Summary ── */}
        <div className="flex flex-col gap-5">
          <div className="bg-white rounded-lg border border-line-1 p-5 sticky top-6">
            <h3 className="text-heading font-semibold text-primary-text mb-4">Invoice Summary</h3>

            {/* PO vs Invoice comparison */}
            {selectedPO && amount > 0 && (
              <div className="mb-4 pb-4 border-b border-line-1">
                <p className="text-caption font-semibold text-secondary-text mb-3">PO vs Invoice</p>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-caption text-secondary-text">PO Value</span>
                    <span className="text-caption font-medium text-primary-text">{fmt(selectedPO.grandTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption text-secondary-text">Invoice Total</span>
                    <span className="text-caption font-medium text-primary-text">{fmt(total)}</span>
                  </div>
                  <div className={`flex justify-between border-t border-line-1 pt-2 ${total > selectedPO.grandTotal ? 'text-error' : 'text-success'}`}>
                    <span className="text-caption font-semibold">Difference</span>
                    <span className="text-caption font-bold">
                      {total > selectedPO.grandTotal ? '▲ ' : '▼ '}{fmt(Math.abs(total - selectedPO.grandTotal))}
                    </span>
                  </div>
                  {total > selectedPO.grandTotal && (
                    <p className="text-caption text-error bg-[#fdeaea] px-3 py-2 rounded-md">
                      Invoice exceeds PO value. Buyer approval may be required.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="text-body text-secondary-text">Amount</span>
                <span className="text-body font-medium text-primary-text">{amount ? fmt(amount) : '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body text-secondary-text">Tax ({tax}%)</span>
                <span className="text-body font-medium text-primary-text">{taxAmt ? fmt(taxAmt) : '—'}</span>
              </div>
              <div className="flex justify-between border-t border-line-1 pt-2">
                <span className="text-heading font-semibold text-primary-text">Total</span>
                <span className="text-heading font-bold text-primary">{total ? fmt(total) : '—'}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-6">
              <Button variant="primary" size="lg" className="w-full justify-center"
                onClick={handleSubmit}
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                }>
                Submit Invoice
              </Button>
            </div>
          </div>

          {/* Existing invoices */}
          {mockInvoices.length > 0 && (
            <div className="bg-white rounded-lg border border-line-1 p-4">
              <p className="text-caption font-semibold text-secondary-text mb-3">Previous Invoices</p>
              <div className="flex flex-col gap-2">
                {mockInvoices.map(inv => (
                  <div key={inv.id} className="flex items-center justify-between py-1.5 border-b border-line-1 last:border-0">
                    <div>
                      <p className="text-caption font-medium text-primary-text">{inv.invoiceNumber}</p>
                      <p className="text-[11px] text-secondary-text font-mono">{inv.poId}</p>
                    </div>
                    <span className={`text-caption font-semibold px-2 py-0.5 rounded-sm
                      ${inv.paymentStatus === 'completed' ? 'bg-[#edfae9] text-success' :
                        inv.paymentStatus === 'processing' ? 'bg-bg-1 text-primary' : 'bg-[#fff3e0] text-[#e07b00]'}`}>
                      {inv.paymentStatus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
