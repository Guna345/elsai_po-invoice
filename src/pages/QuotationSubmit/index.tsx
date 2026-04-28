import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { mockRFQs } from '@/data/mock-rfqs';

/* ── Field row: label + required marker ── */
function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <label className="text-caption font-medium text-primary-text flex items-center gap-1">
      {label}
      {required && <span className="text-error">*</span>}
    </label>
  );
}

/* ── Textarea ── */
function Textarea({
  placeholder, value, onChange, rows = 3, error,
}: {
  placeholder?: string; value: string;
  onChange: (v: string) => void; rows?: number; error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <textarea
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full px-4 py-2.5 rounded-md border bg-textfield-bg text-body text-primary-text
          placeholder:text-secondary-text resize-none
          border-line-1 focus:outline-none focus:border-secondary transition-colors
          ${error ? 'border-error' : ''}`}
      />
      {error && <span className="text-caption text-error">{error}</span>}
    </div>
  );
}

/* ── File Upload Zone ── */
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
      <input type="file" accept=".pdf,.xlsx,.xls" className="sr-only"
        onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} />
      {file ? (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-bg-1 border border-line-1 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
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
              Drop file here or <span className="text-primary">browse</span>
            </p>
            <p className="text-caption text-secondary-text mt-1">PDF or Excel, max 10 MB</p>
          </div>
        </>
      )}
    </label>
  );
}

/* ── Validation ── */
interface FormState {
  rfqId: string;
  unitPrice: string;
  tax: string;
  deliveryTimeline: string;
  validityDays: string;
  notes: string;
  file: File | null;
}
type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.rfqId)            e.rfqId = 'Please select an RFQ.';
  if (!f.unitPrice)        e.unitPrice = 'Unit price is required.';
  else if (isNaN(+f.unitPrice) || +f.unitPrice <= 0) e.unitPrice = 'Enter a valid price.';
  if (!f.tax)              e.tax = 'Tax % is required.';
  else if (isNaN(+f.tax))  e.tax = 'Enter a valid tax percentage.';
  if (!f.deliveryTimeline) e.deliveryTimeline = 'Delivery timeline is required.';
  if (!f.file)             e.file = 'Please upload your quotation document.';
  return e;
}

export default function QuotationSubmitPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    rfqId: '', unitPrice: '', tax: '18', deliveryTimeline: '', validityDays: '30', notes: '', file: null,
  });
  const [errors, setErrors]     = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function set(key: keyof FormState, value: string | File | null) {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(draft = false) {
    if (!draft) {
      const e = validate(form);
      if (Object.keys(e).length) { setErrors(e); return; }
    }
    setSubmitted(true);
    setTimeout(() => navigate('/rfqs'), 2000);
  }

  const unitPrice = parseFloat(form.unitPrice) || 0;
  const tax       = parseFloat(form.tax) || 0;
  const taxAmt    = unitPrice * (tax / 100);
  const total     = unitPrice + taxAmt;

  if (submitted) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] gap-5">
        <div className="w-16 h-16 rounded-lg bg-[#edfae9] flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="text-heading font-semibold text-primary-text">Quotation Submitted!</h2>
        <p className="text-body text-secondary-text text-center max-w-sm">
          Your quotation has been submitted successfully. The buyer will review and respond shortly.
        </p>
        <p className="text-caption text-secondary-text">Redirecting to RFQ Dashboard…</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[900px]">

      {/* ── Header ── */}
      <header className="mb-8">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-caption text-secondary-text hover:text-primary-text mb-3 transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
        <h1 className="text-display font-bold text-primary-text">Submit Quotation</h1>
        <p className="text-body text-secondary-text mt-1">
          Provide your pricing and delivery details for the RFQ.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Left: Form ── */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* RFQ Reference */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-5">RFQ Reference</h2>
            <div className="flex flex-col gap-1">
              <FieldLabel label="Select RFQ" required />
              <select
                value={form.rfqId}
                onChange={e => set('rfqId', e.target.value)}
                className={`w-full px-4 py-2.5 rounded-md border bg-textfield-bg text-body text-primary-text
                  focus:outline-none focus:border-secondary transition-colors appearance-none
                  ${errors.rfqId ? 'border-error' : 'border-line-1'}`}
              >
                <option value="">— Select an RFQ —</option>
                {mockRFQs.filter(r => r.status !== 'expired').map(r => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.product}
                  </option>
                ))}
              </select>
              {errors.rfqId && <span className="text-caption text-error">{errors.rfqId}</span>}
            </div>
          </div>

          {/* Quotation File */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-1">Quotation Document</h2>
            <p className="text-caption text-secondary-text mb-5">Upload your signed quotation (PDF or Excel).</p>
            <FileUpload file={form.file} onFile={f => set('file', f)} />
            {errors.file && <span className="text-caption text-error mt-2 block">{errors.file}</span>}
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-5">Pricing Details</h2>
            <div className="grid grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <FieldLabel label="Unit Price (₹)" required />
                <Input
                  type="number" min="0" placeholder="0.00"
                  value={form.unitPrice} onChange={e => set('unitPrice', e.target.value)}
                  error={errors.unitPrice}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Tax (%)" required />
                <Input
                  type="number" min="0" max="100" placeholder="18"
                  value={form.tax} onChange={e => set('tax', e.target.value)}
                  error={errors.tax}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Delivery Timeline" required />
                <Input
                  placeholder="e.g. 14 days from PO"
                  value={form.deliveryTimeline} onChange={e => set('deliveryTimeline', e.target.value)}
                  error={errors.deliveryTimeline}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FieldLabel label="Validity (days)" />
                <Input
                  type="number" min="1" placeholder="30"
                  value={form.validityDays} onChange={e => set('validityDays', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-lg border border-line-1 p-6">
            <h2 className="text-heading font-semibold text-primary-text mb-5">Additional Notes</h2>
            <div className="flex flex-col gap-1">
              <FieldLabel label="Notes / Terms" />
              <Textarea
                placeholder="Delivery terms, payment conditions, warranties…"
                value={form.notes} onChange={v => set('notes', v)} rows={4}
              />
            </div>
          </div>
        </div>

        {/* ── Right: Summary + Actions ── */}
        <div className="flex flex-col gap-5">

          {/* Price Summary */}
          <div className="bg-white rounded-lg border border-line-1 p-5 sticky top-6">
            <h3 className="text-heading font-semibold text-primary-text mb-4">Quote Summary</h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-body text-secondary-text">Unit Price</span>
                <span className="text-body font-medium text-primary-text">
                  {unitPrice ? `₹ ${unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-body text-secondary-text">Tax ({tax}%)</span>
                <span className="text-body font-medium text-primary-text">
                  {taxAmt ? `₹ ${taxAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </span>
              </div>
              <div className="border-t border-line-1 pt-3 flex justify-between items-center">
                <span className="text-body font-semibold text-primary-text">Total / Unit</span>
                <span className="text-heading font-bold text-primary">
                  {total ? `₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </span>
              </div>
              {form.validityDays && (
                <p className="text-caption text-secondary-text">
                  Valid for {form.validityDays} days from submission
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 mt-6">
              <Button variant="primary" size="lg" className="w-full justify-center"
                onClick={() => handleSubmit(false)}>
                Submit Quotation
              </Button>
              <Button variant="secondary" size="md" className="w-full justify-center"
                onClick={() => handleSubmit(true)}>
                Save as Draft
              </Button>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-bg-1 rounded-lg border border-primary/15 p-4">
            <p className="text-caption font-semibold text-primary mb-2">Tips</p>
            <ul className="flex flex-col gap-1.5">
              {[
                'Attach a signed quotation PDF.',
                'Double-check delivery timeline.',
                'Include GST registration number in notes.',
                'Respond before the deadline.',
              ].map(tip => (
                <li key={tip} className="flex items-start gap-2 text-caption text-secondary-text">
                  <span className="text-primary mt-0.5">·</span>{tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
