// Mock data for development without backend

export const mockDashboardStats = {
  openTickets: 24,
  closedTickets: 156,
  overdueTickets: 8,
  slaCompliance: 87,
  openTicketsTrend: 12,
  closedTicketsTrend: -5,
  overdueTicketsTrend: 3,
  slaComplianceTrend: 2,
};

export const mockTicketTrend = [
  { date: 'Mon', tickets: 12 },
  { date: 'Tue', tickets: 19 },
  { date: 'Wed', tickets: 15 },
  { date: 'Thu', tickets: 25 },
  { date: 'Fri', tickets: 22 },
  { date: 'Sat', tickets: 8 },
  { date: 'Sun', tickets: 5 },
];

export const mockTechnicianPerformance = [
  { name: 'John', resolved: 45, pending: 12 },
  { name: 'Sarah', resolved: 38, pending: 8 },
  { name: 'Mike', resolved: 52, pending: 15 },
  { name: 'Lisa', resolved: 41, pending: 10 },
];

export const mockRecentTickets = [
  {
    id: 'T001',
    title: 'Printer not working in Accounting',
    status: 'open',
    created_by: 'Jane Smith',
    created_at: '2 hours ago',
  },
  {
    id: 'T002', 
    title: 'Cannot access shared drive',
    status: 'in_progress',
    created_by: 'Bob Johnson',
    created_at: '4 hours ago',
  },
  {
    id: 'T003',
    title: 'Email server down',
    status: 'resolved',
    created_by: 'Alice Brown',
    created_at: '6 hours ago',
  },
  {
    id: 'T004',
    title: 'VPN connection issues',
    status: 'open',
    created_by: 'Tom Wilson',
    created_at: '8 hours ago',
  },
  {
    id: 'T005',
    title: 'Software installation request',
    status: 'resolved',
    created_by: 'Carol Davis',
    created_at: '1 day ago',
  },
];
