"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Candidate, StatusSummary } from "@/lib/types";
import { StatusBadge } from "@/components/candidates/status-badge";
import { Users, CheckCircle, XCircle, Clock } from "lucide-react";

export default function Dashboard() {
  const [summary, setSummary] = useState<StatusSummary | null>(null);
  const [recentCandidates, setRecentCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [summaryRes, candidatesRes] = await Promise.all([
          fetch("/api/reports/summary"),
          fetch("/api/candidates?limit=5"),
        ]);

        const summaryData = await summaryRes.json();
        const candidatesData = await candidatesRes.json();

        setSummary(summaryData.data);
        setRecentCandidates(candidatesData.data?.slice(0, 5) || []);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const statCards = [
    {
      title: "Total Candidates",
      value: summary?.total || 0,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Hired",
      value: summary?.hired || 0,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Rejected",
      value: summary?.rejected || 0,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Pending Interview",
      value: summary?.interviewPending || 0,
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome to Recruiter Dashboard</h1>
          <p className="text-gray-600 mt-2">Sarhad College HR Department</p>
        </div>
        <Link href="/candidates/new">
          <Button size="lg">Add New Candidate</Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{card.title}</p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Candidates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-6">Recent Candidates</h2>
            {loading ? (
              <p className="text-gray-500">Loading...</p>
            ) : recentCandidates.length === 0 ? (
              <p className="text-gray-500">No candidates yet.</p>
            ) : (
              <div className="space-y-4">
                {recentCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{candidate.name}</p>
                      <p className="text-sm text-gray-600">{candidate.email}</p>
                      <p className="text-sm text-gray-500">{candidate.position}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={candidate.status} />
                      <Link href={`/candidates/${candidate.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Link href="/candidates" className="mt-6 block">
              <Button variant="outline" className="w-full">
                View All Candidates
              </Button>
            </Link>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/candidates/new" className="block">
              <Button variant="outline" className="w-full justify-start">
                Add New Candidate
              </Button>
            </Link>
            <Link href="/candidates" className="block">
              <Button variant="outline" className="w-full justify-start">
                View All Candidates
              </Button>
            </Link>
            <Link href="/reports" className="block">
              <Button variant="outline" className="w-full justify-start">
                View Reports
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
