export type InvoiceStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'overdue';

export interface Invoice {
  id: string;
  poId: string;
  rfqId: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  tax: number;
  total: number;
  currency: string;
  status: InvoiceStatus;
  paymentStatus: PaymentStatus;
  paymentDate?: string;
  notes: string;
  fileName?: string;
}

export interface Notification {
  id: string;
  type: 'rfq' | 'po' | 'invoice' | 'payment' | 'deadline';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  referenceId?: string;
}
