'use client';

import { useQuery } from '@tanstack/react-query';
import { mockTechnicianPerformance } from '@/lib/api/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TechnicianPerformance() {
  // Mock data - no API call needed
  const performanceData = mockTechnicianPerformance;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Technician Performance</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={performanceData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="resolved" fill="#10B981" />
          <Bar dataKey="pending" fill="#F59E0B" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
