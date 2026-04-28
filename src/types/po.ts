export type POStatus = 'sent' | 'accepted' | 'delivered' | 'cancelled';

export interface POLineItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  tax: number;
  total: number;
}

export interface PO {
  id: string;
  rfqId: string;
  product: string;
  buyerName: string;
  buyerCompany: string;
  issueDate: string;
  deliveryDate: string;
  deliveryTerms: string;
  deliveryLocation: string;
  paymentTerms: string;
  status: POStatus;
  lineItems: POLineItem[];
  subtotal: number;
  taxTotal: number;
  grandTotal: number;
  currency: string;
  notes: string;
}
