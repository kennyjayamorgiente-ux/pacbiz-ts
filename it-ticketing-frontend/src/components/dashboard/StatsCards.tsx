'use client';

import { useQuery } from '@tanstack/react-query';
import { mockDashboardStats } from '@/lib/api/mockData';
import { Ticket, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function StatsCards() {
  // Mock data - no API call needed
  const stats = mockDashboardStats;
  const isLoading = false;

  if (isLoading) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        </div>
      ))}
    </div>;
  }

  const cards = [
    {
      title: 'Open Tickets',
      value: stats.openTickets,
      icon: Ticket,
      color: 'blue',
      trend: stats.openTicketsTrend,
    },
    {
      title: 'Closed Tickets',
      value: stats.closedTickets,
      icon: CheckCircle,
      color: 'green',
      trend: stats.closedTicketsTrend,
    },
    {
      title: 'Overdue',
      value: stats.overdueTickets,
      icon: Clock,
      color: 'red',
      trend: stats.overdueTicketsTrend,
    },
    {
      title: 'SLA Compliance',
      value: `${stats.slaCompliance}%`,
      icon: AlertCircle,
      color: 'yellow',
      trend: stats.slaComplianceTrend,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        const colorClasses: Record<string, string> = {
          blue: 'bg-blue-100 text-blue-600',
          green: 'bg-green-100 text-green-600',
          red: 'bg-red-100 text-red-600',
          yellow: 'bg-yellow-100 text-yellow-600',
        };

        return (
          <div
            key={card.title}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  {card.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {card.value}
                </p>
                {card.trend && (
                  <p
                    className={`text-sm mt-2 ${
                      card.trend > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {card.trend > 0 ? '↑' : '↓'} {Math.abs(card.trend)}%
                  </p>
                )}
              </div>
              <div className={`p-3 rounded-full ${colorClasses[card.color]}`}>
                <Icon size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
