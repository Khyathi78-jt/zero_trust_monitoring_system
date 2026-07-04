'use client';

import { MonitoringProvider } from '@/contexts/MonitoringContext';
import { DashboardContent } from '@/components/DashboardContent';

export default function Page() {
  return (
    <MonitoringProvider>
      <DashboardContent />
    </MonitoringProvider>
  );
}
