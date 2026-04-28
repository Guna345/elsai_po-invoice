import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import DashboardPage       from '@/pages/Dashboard';
import ReceiveRFQPage      from '@/pages/ReceiveRFQ';
import QuotationSubmitPage from '@/pages/QuotationSubmit';
import POManagementPage    from '@/pages/POManagement';
import InvoiceSubmitPage   from '@/pages/InvoiceSubmit';
import StatusTrackingPage  from '@/pages/StatusTracking';
import NotificationsPage   from '@/pages/Notifications';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index               element={<DashboardPage />} />
          <Route path="rfqs"         element={<ReceiveRFQPage />} />
          <Route path="quotations"   element={<QuotationSubmitPage />} />
          <Route path="purchase-orders" element={<POManagementPage />} />
          <Route path="invoices"     element={<InvoiceSubmitPage />} />
          <Route path="status"       element={<StatusTrackingPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="*"            element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
