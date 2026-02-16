import { Suspense } from 'react';
import StatsCards from '@/components/dashboard/StatsCards';
import TicketTrendChart from '@/components/dashboard/TicketTrendChart';
import RecentTickets from '@/components/dashboard/RecentTickets';
import TechnicianPerformance from '@/components/dashboard/TechnicianPerformance';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export const metadata = {
  title: 'Admin Dashboard | IT Ticketing System',
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Overview of IT support tickets and performance metrics
        </p>
      </div>

      {/* Stats Cards */}
      <Suspense fallback={<LoadingSpinner />}>
        <StatsCards />
      </Suspense>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Suspense fallback={<LoadingSpinner />}>
          <TicketTrendChart />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <TechnicianPerformance />
        </Suspense>
      </div>

      {/* Recent Tickets */}
      <Suspense fallback={<LoadingSpinner />}>
        <RecentTickets />
      </Suspense>
    </div>
  );
}
