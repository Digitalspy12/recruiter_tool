"use client";

import { useEffect, useState } from "react";
import { Candidate } from "@/lib/types";
import { CandidateTable } from "@/components/candidates/candidate-table";
import { FilterSidebar, FilterState } from "@/components/candidates/filter-sidebar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "",
    position: "",
  });

  // Fetch all candidates
  useEffect(() => {
    async function fetchCandidates() {
      try {
        const res = await fetch("/api/candidates");
        const data = await res.json();
        setCandidates(data.data || []);
        setFilteredCandidates(data.data || []);
      } catch (error) {
        console.error("Error fetching candidates:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCandidates();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = candidates;

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchLower) ||
          c.email.toLowerCase().includes(searchLower)
      );
    }

    if (filters.status) {
      filtered = filtered.filter((c) => c.status === filters.status);
    }

    if (filters.position) {
      filtered = filtered.filter((c) => c.position === filters.position);
    }

    setFilteredCandidates(filtered);
  }, [candidates, filters]);

  const handleFilter = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleDelete = async (id: string) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Candidates</h1>
        <Link href="/candidates/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Candidate
          </Button>
        </Link>
      </div>

      {/* Filter and Table */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div>
          <FilterSidebar onFilter={handleFilter} />
        </div>

        {/* Table */}
        <div className="lg:col-span-3">
          {loading ? (
            <p className="text-gray-500">Loading candidates...</p>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-4">
                Showing {filteredCandidates.length} of {candidates.length} candidates
              </p>
              <CandidateTable candidates={filteredCandidates} onDelete={handleDelete} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
