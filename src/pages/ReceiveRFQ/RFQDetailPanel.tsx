import { StatusBadge, PriorityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { RFQ } from '@/types/rfq';

interface RFQDetailPanelProps {
  rfq: RFQ;
  onClose: () => void;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

/* File icon by extension */
function FileIcon({ type }: { type: string }) {
  const isPdf = type === 'pdf';
  return (
    <div className={`w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 ${isPdf ? 'bg-[#fdeaea]' : 'bg-bg-1'}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className={isPdf ? 'text-error' : 'text-primary'}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    </div>
  );
}

/* Section label + content row */
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-caption text-secondary-text">{label}</span>
      <span className="text-body text-primary-text font-medium">{value}</span>
    </div>
  );
}

export function RFQDetailPanel({ rfq, onClose }: RFQDetailPanelProps) {
  const isExpired = rfq.status === 'expired';

  return (
    /* Overlay backdrop (mobile) + panel */
    <div className="flex flex-col h-full bg-white border-l border-line-1">

      {/* ── Panel Header ── */}
      <div className="flex items-start justify-between px-6 py-5 border-b border-line-1 flex-shrink-0">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-caption font-medium text-primary">{rfq.id}</span>
          <h2 className="text-heading font-semibold text-primary-text leading-snug">{rfq.product}</h2>
          <div className="flex items-center gap-2 mt-1">
            <StatusBadge status={rfq.status} />
            <PriorityBadge priority={rfq.priority} />
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close detail panel"
          className="ml-4 mt-1 p-1.5 rounded-md text-secondary-text hover:text-primary-text hover:bg-bg-1 transition-colors flex-shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* ── Scrollable Body ── */}
      <div className="flex-1 overflow-y-auto">

        {/* A. Basic Info */}
        <section className="px-6 py-5 border-b border-line-1">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">
            Basic Information
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <DetailRow label="RFQ ID"            value={rfq.id} />
            <DetailRow label="Requestor"          value={rfq.requestorName} />
            <DetailRow label="Company"            value={rfq.requestorCompany} />
            <DetailRow label="Submission Date"    value={formatDate(rfq.submissionDate)} />
            <DetailRow label="Response Deadline"  value={formatDate(rfq.responseDeadline)} />
            <DetailRow label="Received On"        value={formatDate(rfq.receivedDate)} />
          </div>
        </section>

        {/* B. Requirement Details */}
        <section className="px-6 py-5 border-b border-line-1">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">
            Requirement Details
          </h3>
          <div className="flex flex-col gap-4">
            <DetailRow label="Product Name" value={rfq.product} />

            <div className="flex flex-col gap-1">
              <span className="text-caption text-secondary-text">Description</span>
              <p className="text-body text-primary-text">{rfq.description}</p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-caption text-secondary-text">Technical Specifications</span>
              <div className="bg-bg-1 rounded-md px-4 py-3">
                <p className="font-mono text-caption text-primary-text leading-relaxed">{rfq.specs}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <DetailRow label="Quantity"           value={`${rfq.quantity.toLocaleString()} ${rfq.unit}`} />
              <DetailRow label="Expected Timeline"  value={rfq.expectedTimeline} />
              <DetailRow label="Delivery Date"      value={formatDate(rfq.deliveryDate)} />
              <DetailRow label="Delivery Location"  value={rfq.deliveryLocation} />
            </div>
          </div>
        </section>

        {/* C. Attachments */}
        <section className="px-6 py-5">
          <h3 className="text-caption font-semibold text-secondary-text uppercase tracking-wide mb-4">
            Attachments ({rfq.attachments.length})
          </h3>
          {rfq.attachments.length === 0 ? (
            <p className="text-body text-secondary-text">No attachments provided.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {rfq.attachments.map((file) => (
                <li key={file.id}
                  className="flex items-center gap-3 p-3 rounded-md border border-line-1 hover:border-primary/30 hover:bg-bg-2 transition-colors">
                  <FileIcon type={file.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-body text-primary-text font-medium truncate">{file.name}</p>
                    <p className="text-caption text-secondary-text">{file.size}</p>
                  </div>
                  <button
                    aria-label={`Download ${file.name}`}
                    className="p-1.5 rounded-md text-secondary-text hover:text-primary hover:bg-bg-1 transition-colors flex-shrink-0"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Expired notice */}
        {isExpired && (
          <div className="mx-6 mb-5 flex items-start gap-3 px-4 py-3 bg-[#fdeaea] rounded-md border border-error/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="text-error flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-caption text-error">
              This RFQ has expired. The response deadline has passed and submissions are no longer accepted.
            </p>
          </div>
        )}
      </div>

      {/* ── Sticky Footer Actions ── */}
      <div className="flex-shrink-0 px-6 py-4 border-t border-line-1 bg-white">
        <div className="flex flex-col gap-3">
          {/* Primary CTA */}
          <Button
            variant="primary"
            size="lg"
            disabled={isExpired}
            className="w-full justify-center"
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            }
          >
            Submit Quotation
          </Button>

          {/* Secondary CTAs */}
          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="md"
              disabled={isExpired}
              className="flex-1 justify-center"
              icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
              }
            >
              Ask Clarification
            </Button>
            <Button
              variant="ghost"
              size="md"
              className="flex-1 justify-center"
              icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              }
            >
              Download RFQ
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
