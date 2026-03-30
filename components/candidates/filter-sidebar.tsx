"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldGroup, FieldLabel } from "@/components/ui/field";

interface FilterSidebarProps {
  onFilter: (filters: FilterState) => void;
}

export interface FilterState {
  search: string;
  status: string;
  position: string;
}

export function FilterSidebar({ onFilter }: FilterSidebarProps) {
  const [positions, setPositions] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "",
    position: "",
  });

  const statuses = ["Applied", "Interview Pending", "Rejected", "Hired"];

  useEffect(() => {
    async function fetchPositions() {
      try {
        const res = await fetch("/api/positions");
        const data = await res.json();
        setPositions(data.data || []);
      } catch (error) {
        console.error("Error fetching positions:", error);
      }
    }
    fetchPositions();
  }, []);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleReset = () => {
    const resetFilters = { search: "", status: "", position: "" };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <Card className="p-4 h-fit sticky top-4">
      <h3 className="text-lg font-semibold mb-4">Filter</h3>

      <div className="space-y-4">
        <FieldGroup>
          <FieldLabel htmlFor="search">Search by Name/Email</FieldLabel>
          <Input
            id="search"
            placeholder="Search..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </FieldGroup>

        <FieldGroup>
          <FieldLabel htmlFor="status">Status</FieldLabel>
          <Select value={filters.status || "all"} onValueChange={(value) => handleFilterChange("status", value === "all" ? "" : value)}>
            <SelectTrigger id="status">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => {
                if (!status || status.trim() === "") return null;
                return (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </FieldGroup>

        <FieldGroup>
          <FieldLabel htmlFor="position">Position</FieldLabel>
          <Select value={filters.position || "all"} onValueChange={(value) => handleFilterChange("position", value === "all" ? "" : value)}>
            <SelectTrigger id="position">
              <SelectValue placeholder="All Positions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Positions</SelectItem>
              {positions.map((pos) => {
                if (!pos || pos.trim() === "") return null;
                return (
                  <SelectItem key={pos} value={pos}>
                    {pos}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </FieldGroup>

        <Button
          variant="outline"
          onClick={handleReset}
          className="w-full"
        >
          Reset Filters
        </Button>
      </div>
    </Card>
  );
}
