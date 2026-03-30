"use client";

import { StatusSummary } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { CheckCircle, XCircle, Clock, Users } from "lucide-react";

interface StatusSummaryProps {
  summary: StatusSummary;
}

export function StatusSummaryCards({ summary }: StatusSummaryProps) {
  const cards = [
    {
      title: "Total Candidates",
      value: summary.total,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      percentage: "100%",
    },
    {
      title: "Hired",
      value: summary.hired,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
      percentage: `${summary.total ? Math.round((summary.hired / summary.total) * 100) : 0}%`,
    },
    {
      title: "Rejected",
      value: summary.rejected,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
      percentage: `${summary.total ? Math.round((summary.rejected / summary.total) * 100) : 0}%`,
    },
    {
      title: "Pending Interview",
      value: summary.interviewPending,
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
      percentage: `${summary.total ? Math.round((summary.interviewPending / summary.total) * 100) : 0}%`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm">{card.title}</p>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
                <p className="text-xs text-gray-500 mt-1">{card.percentage} of total</p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
