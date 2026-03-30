"use client";

import { PositionBreakdown } from "@/lib/types";
import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PositionBreakdownProps {
  breakdown: PositionBreakdown[];
}

export function PositionBreakdownChart({ breakdown }: PositionBreakdownProps) {
  if (breakdown.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Candidates by Position</h3>
        <p className="text-gray-500">No data available</p>
      </Card>
    );
  }

  const chartData = breakdown.map((item) => ({
    position: item.position.length > 15 ? item.position.substring(0, 15) + "..." : item.position,
    fullPosition: item.position,
    Hired: item.hired,
    Rejected: item.rejected,
    Applied: item.applied,
    Pending: item.interviewPending,
  }));

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-6">Candidates by Position</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="position" angle={-45} textAnchor="end" height={80} />
          <YAxis />
          <Tooltip formatter={(value) => value} />
          <Legend />
          <Bar dataKey="Hired" fill="#10b981" />
          <Bar dataKey="Pending" fill="#f59e0b" />
          <Bar dataKey="Applied" fill="#3b82f6" />
          <Bar dataKey="Rejected" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>

      {/* Table View */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 px-4">Position</th>
              <th className="text-center py-2 px-4">Total</th>
              <th className="text-center py-2 px-4">Hired</th>
              <th className="text-center py-2 px-4">Rejected</th>
              <th className="text-center py-2 px-4">Applied</th>
              <th className="text-center py-2 px-4">Pending</th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((item) => (
              <tr key={item.position} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{item.position}</td>
                <td className="text-center py-3 px-4 font-semibold">{item.total}</td>
                <td className="text-center py-3 px-4 text-green-600">{item.hired}</td>
                <td className="text-center py-3 px-4 text-red-600">{item.rejected}</td>
                <td className="text-center py-3 px-4 text-blue-600">{item.applied}</td>
                <td className="text-center py-3 px-4 text-yellow-600">{item.interviewPending}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
