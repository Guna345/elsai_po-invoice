interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = 'No RFQs found',
  description = 'You have no incoming quotation requests at the moment.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      {/* Inbox icon */}
      <div className="w-16 h-16 rounded-lg bg-bg-1 flex items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          className="text-primary">
          <path d="M22 12h-6l-2 3H10l-2-3H2" />
          <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
        </svg>
      </div>
      <p className="text-heading font-semibold text-primary-text">{title}</p>
      <p className="text-body text-secondary-text max-w-xs">{description}</p>
    </div>
  );
}

/* Error state variant */
export function ErrorState({ message = 'Something went wrong. Please try again.' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="w-16 h-16 rounded-lg bg-[#fdeaea] flex items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          className="text-error">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <p className="text-heading font-semibold text-primary-text">Failed to load RFQs</p>
      <p className="text-body text-secondary-text max-w-xs">{message}</p>
    </div>
  );
}
