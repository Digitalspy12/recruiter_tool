"use client";

import { useEffect, useState } from "react";
import { StatusSummary, PositionBreakdown } from "@/lib/types";
import { StatusSummaryCards } from "@/components/reports/status-summary";
import { PositionBreakdownChart } from "@/components/reports/position-breakdown";
import { ExportButton } from "@/components/reports/export-button";

export default function ReportsPage() {
  const [summary, setSummary] = useState<StatusSummary | null>(null);
  const [breakdown, setBreakdown] = useState<PositionBreakdown[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        const [summaryRes, breakdownRes] = await Promise.all([
          fetch("/api/reports/summary"),
          fetch("/api/reports/by-position"),
        ]);

        const summaryData = await summaryRes.json();
        const breakdownData = await breakdownRes.json();

        setSummary(summaryData.data);
        setBreakdown(breakdownData.data || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  if (loading) {
    return <div className="py-8 text-center">Loading reports...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">Candidate recruitment insights and statistics</p>
        </div>
        <ExportButton />
      </div>

      {/* Status Summary */}
      {summary && <StatusSummaryCards summary={summary} />}

      {/* Position Breakdown */}
      <PositionBreakdownChart breakdown={breakdown} />
    </div>
  );
}
