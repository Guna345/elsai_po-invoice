export type RFQStatus = 'new' | 'viewed' | 'responded' | 'expired';
export type RFQPriority = 'high' | 'medium' | 'low';

export interface RFQAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
}

export interface RFQ {
  id: string;
  product: string;
  description: string;
  specs: string;
  quantity: number;
  unit: string;
  deliveryLocation: string;
  expectedTimeline: string;
  deliveryDate: string;
  receivedDate: string;
  submissionDate: string;
  responseDeadline: string;
  requestorName: string;
  requestorCompany: string;
  status: RFQStatus;
  priority: RFQPriority;
  attachments: RFQAttachment[];
}
