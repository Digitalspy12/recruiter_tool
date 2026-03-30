// Candidate status types
export type CandidateStatus = "Applied" | "Interview Pending" | "Rejected" | "Hired";

// Main Candidate interface
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  position: string;
  applicationDate: string; // ISO date string
  interviewDate?: string; // ISO date string
  status: CandidateStatus;
  salary?: number;
  notes?: string;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

// Request/Response types
export interface CandidateInput {
  name: string;
  email: string;
  phone?: string;
  position: string;
  applicationDate: string;
  interviewDate?: string;
  status?: CandidateStatus;
  salary?: number;
  notes?: string;
}

// Report types
export interface StatusSummary {
  applied: number;
  interviewPending: number;
  rejected: number;
  hired: number;
  total: number;
}

export interface PositionBreakdown {
  position: string;
  total: number;
  hired: number;
  rejected: number;
  applied: number;
  interviewPending: number;
}

export interface ReportData {
  statusSummary: StatusSummary;
  positionBreakdown: PositionBreakdown[];
  recentApplications: Candidate[];
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
