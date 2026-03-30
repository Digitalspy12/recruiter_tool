import { CandidateStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: CandidateStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig: Record<CandidateStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    Applied: { label: "Applied", variant: "secondary" },
    "Interview Pending": { label: "Interview Pending", variant: "default" },
    Rejected: { label: "Rejected", variant: "destructive" },
    Hired: { label: "Hired", variant: "default" },
  };

  const config = statusConfig[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
