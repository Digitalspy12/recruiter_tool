import { z } from "zod";
import { CandidateStatus } from "./types";

// Candidate validation schema
export const candidateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").min(5, "Email is required"),
  phone: z.string().nonempty("Phone number is required").refine(
    (val) => /^\+91[0-9]{10}$/.test(val),
    "Mobile number must be exactly 10 digits and start with +91"
  ),
  position: z.string().min(2, "Position is required"),
  applicationDate: z.string().refine(
    (val) => !isNaN(Date.parse(val)),
    "Invalid application date"
  ),
  interviewDate: z.string().refine(
    (val) => !val || !isNaN(Date.parse(val)),
    "Invalid interview date"
  ).optional(),
  status: z.enum(["Applied", "Interview Pending", "Rejected", "Hired"]).optional(),
  salary: z.number().refine(
    (val) => !val || val > 0,
    "Salary must be positive"
  ).optional(),
  notes: z.string().max(500).optional(),
});

// Type inference from schema
export type CandidateFormData = z.infer<typeof candidateSchema>;

// Validate candidate data
export function validateCandidate(data: unknown): { valid: boolean; errors?: Record<string, string> } {
  try {
    candidateSchema.parse(data);
    return { valid: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.errors.forEach((err) => {
        const path = err.path.join(".");
        errors[path] = err.message;
      });
      return { valid: false, errors };
    }
    return { valid: false, errors: { general: "Validation failed" } };
  }
}

// Validate position name
export const positionSchema = z.string().min(2).max(100);
