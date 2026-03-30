"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Candidate, CandidateInput, CandidateStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FieldGroup, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";

interface CandidateFormProps {
  candidate?: Candidate;
  onSuccess?: () => void;
}

const statuses: CandidateStatus[] = ["Applied", "Interview Pending", "Rejected", "Hired"];

export function CandidateForm({ candidate, onSuccess }: CandidateFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [positions, setPositions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showCustomPosition, setShowCustomPosition] = useState(false);
  const [formData, setFormData] = useState<CandidateInput>({
    name: candidate?.name || "",
    email: candidate?.email || "",
    phone: candidate?.phone || "+91",
    position: candidate?.position || "",
    applicationDate: candidate?.applicationDate || new Date().toISOString().split("T")[0],
    interviewDate: candidate?.interviewDate || "",
    status: candidate?.status || "Applied",
    salary: candidate?.salary || undefined,
    notes: candidate?.notes || "",
  });

  // Check if current position is custom (not in predefined list)
  useEffect(() => {
    if (candidate?.position && positions.length > 0) {
      const isCustom = !positions.includes(candidate.position);
      setShowCustomPosition(isCustom);
    }
  }, [positions, candidate?.position]);

  // Fetch positions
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

  const handleChange = (field: keyof CandidateInput, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value === "" ? undefined : value,
    }));
    // Clear error for this field
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      // If it's a custom position and not already in the list, save it
      if (showCustomPosition && formData.position && !positions.includes(formData.position)) {
        try {
          await fetch("/api/positions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ position: formData.position }),
          });
        } catch (error) {
          console.error("Error saving position:", error);
          // Continue even if position save fails
        }
      }

      const url = candidate
        ? `/api/candidates/${candidate.id}`
        : "/api/candidates";

      const method = candidate ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!data.success) {
        if (data.message) {
          const validationErrors = JSON.parse(data.message);
          setErrors(validationErrors);
        }
        toast({
          title: "Error",
          description: data.error || "Failed to save candidate",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success",
        description: data.message || "Candidate saved successfully",
      });

      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/candidates");
      }
    } catch (error) {
      console.error("Error saving candidate:", error);
      toast({
        title: "Error",
        description: "An error occurred while saving the candidate",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel htmlFor="name">Name *</FieldLabel>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Full name"
                disabled={loading}
              />
              {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="email">Email *</FieldLabel>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="email@example.com"
                disabled={loading}
              />
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="phone">Phone Number *</FieldLabel>
              <Input
                id="phone"
                type="tel"
                value={formData.phone ?? ""}
                onChange={(e) => handleChange("phone", e.target.value || undefined)}
                placeholder="+919876543210"
                disabled={loading}
              />
              {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="position">Position *</FieldLabel>
              {!showCustomPosition ? (
                <div className="space-y-2">
                  <Select value={formData.position} onValueChange={(value) => {
                    if (value === "custom") {
                      setShowCustomPosition(true);
                      handleChange("position", "");
                    } else {
                      handleChange("position", value);
                    }
                  }}>
                    <SelectTrigger id="position" disabled={loading}>
                      <SelectValue placeholder="Select position or add custom" />
                    </SelectTrigger>
                    <SelectContent>
                      {positions.map((pos) => {
                        if (!pos || pos.trim() === "") return null;
                        return (
                          <SelectItem key={pos} value={pos}>
                            {pos}
                          </SelectItem>
                        );
                      })}
                      <SelectItem value="custom">+ Add Custom Position</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ) : (
                <div className="space-y-2">
                  <Input
                    id="position"
                    value={formData.position}
                    onChange={(e) => handleChange("position", e.target.value)}
                    placeholder="Enter custom position"
                    disabled={loading}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowCustomPosition(false);
                      handleChange("position", "");
                    }}
                    disabled={loading}
                  >
                    Select from list
                  </Button>
                </div>
              )}
              {errors.position && <p className="text-sm text-red-500 mt-1">{errors.position}</p>}
            </FieldGroup>
          </div>
        </div>

        {/* Dates and Status */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Application & Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldGroup>
              <FieldLabel htmlFor="appDate">Application Date *</FieldLabel>
              <Input
                id="appDate"
                type="date"
                value={formData.applicationDate}
                onChange={(e) => handleChange("applicationDate", e.target.value)}
                disabled={loading}
              />
              {errors.applicationDate && <p className="text-sm text-red-500 mt-1">{errors.applicationDate}</p>}
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="interviewDate">Interview Date</FieldLabel>
              <Input
                id="interviewDate"
                type="date"
                value={formData.interviewDate || ""}
                onChange={(e) => handleChange("interviewDate", e.target.value)}
                disabled={loading}
              />
              {errors.interviewDate && <p className="text-sm text-red-500 mt-1">{errors.interviewDate}</p>}
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="status">Status</FieldLabel>
              <Select value={formData.status || "Applied"} onValueChange={(value) => handleChange("status", value as CandidateStatus)}>
                <SelectTrigger id="status" disabled={loading}>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="salary">Salary (Optional)</FieldLabel>
              <Input
                id="salary"
                type="number"
                value={formData.salary ?? ""}
                onChange={(e) => handleChange("salary", e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="100000"
                disabled={loading}
              />
              {errors.salary && <p className="text-sm text-red-500 mt-1">{errors.salary}</p>}
            </FieldGroup>
          </div>
        </div>

        {/* Notes */}
        <FieldGroup>
          <FieldLabel htmlFor="notes">Notes</FieldLabel>
          <Textarea
            id="notes"
            value={formData.notes || ""}
            onChange={(e) => handleChange("notes", e.target.value)}
            placeholder="Additional notes or comments..."
            rows={4}
            disabled={loading}
          />
          {errors.notes && <p className="text-sm text-red-500 mt-1">{errors.notes}</p>}
        </FieldGroup>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading && <Spinner />}
            {candidate ? "Update Candidate" : "Add Candidate"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
