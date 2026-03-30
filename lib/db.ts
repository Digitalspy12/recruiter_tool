import fs from "fs/promises";
import path from "path";
import { Candidate, CandidateInput, PositionBreakdown, StatusSummary } from "./types";
import { v4 as uuidv4 } from "uuid";

// Get database directory - works in both dev and prod
function getDbDir() {
  return path.join(process.cwd(), "db");
}

// Initialize database files if they don't exist
export async function initializeDb() {
  try {
    const dbDir = getDbDir();
    
    // Create db directory if it doesn't exist
    await fs.mkdir(dbDir, { recursive: true });

    // Initialize candidates.json if it doesn't exist
    const candidatesFile = path.join(dbDir, "candidates.json");
    try {
      await fs.access(candidatesFile);
    } catch {
      await fs.writeFile(candidatesFile, JSON.stringify({ candidates: [] }, null, 2));
    }

    // Initialize positions.json if it doesn't exist
    const positionsFile = path.join(dbDir, "positions.json");
    try {
      await fs.access(positionsFile);
    } catch {
      const defaultPositions = [
        "Sarhad College Recruiter",
        "Software Engineer",
        "HR Manager",
        "Finance Officer",
        "Marketing Manager",
        "Sales Executive",
        "Operations Manager",
        "Data Analyst",
        "UI/UX Designer",
      ];
      await fs.writeFile(positionsFile, JSON.stringify({ positions: defaultPositions }, null, 2));
    }
  } catch (error) {
    console.error("Error initializing database:", error);
    throw new Error("Failed to initialize database");
  }
}

// Read all candidates
export async function getAllCandidates(): Promise<Candidate[]> {
  try {
    await initializeDb();
    const candidatesFile = path.join(getDbDir(), "candidates.json");
    const data = await fs.readFile(candidatesFile, "utf-8");
    const parsed = JSON.parse(data);
    return parsed.candidates || [];
  } catch (error) {
    console.error("Error reading candidates:", error);
    return [];
  }
}

// Read single candidate
export async function getCandidateById(id: string): Promise<Candidate | null> {
  try {
    const candidates = await getAllCandidates();
    return candidates.find((c) => c.id === id) || null;
  } catch (error) {
    console.error("Error reading candidate:", error);
    return null;
  }
}

// Create new candidate
export async function createCandidate(input: CandidateInput): Promise<Candidate> {
  try {
    await initializeDb();
    const candidates = await getAllCandidates();

    const newCandidate: Candidate = {
      id: uuidv4(),
      name: input.name,
      email: input.email,
      phone: input.phone,
      position: input.position,
      applicationDate: input.applicationDate,
      interviewDate: input.interviewDate,
      status: input.status || "Applied",
      salary: input.salary,
      notes: input.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    candidates.push(newCandidate);
    const candidatesFile = path.join(getDbDir(), "candidates.json");
    await fs.writeFile(candidatesFile, JSON.stringify({ candidates }, null, 2));

    return newCandidate;
  } catch (error) {
    console.error("Error creating candidate:", error);
    throw new Error("Failed to create candidate");
  }
}

// Update candidate
export async function updateCandidate(id: string, input: Partial<CandidateInput>): Promise<Candidate | null> {
  try {
    await initializeDb();
    const candidates = await getAllCandidates();
    const index = candidates.findIndex((c) => c.id === id);

    if (index === -1) {
      return null;
    }

    const updated: Candidate = {
      ...candidates[index],
      ...input,
      id, // Preserve ID
      createdAt: candidates[index].createdAt, // Preserve creation date
      updatedAt: new Date().toISOString(),
    };

    candidates[index] = updated;
    const candidatesFile = path.join(getDbDir(), "candidates.json");
    await fs.writeFile(candidatesFile, JSON.stringify({ candidates }, null, 2));

    return updated;
  } catch (error) {
    console.error("Error updating candidate:", error);
    throw new Error("Failed to update candidate");
  }
}

// Delete candidate
export async function deleteCandidate(id: string): Promise<boolean> {
  try {
    await initializeDb();
    const candidates = await getAllCandidates();
    const filtered = candidates.filter((c) => c.id !== id);

    if (filtered.length === candidates.length) {
      return false; // Candidate not found
    }

    const candidatesFile = path.join(getDbDir(), "candidates.json");
    await fs.writeFile(candidatesFile, JSON.stringify({ candidates: filtered }, null, 2));
    return true;
  } catch (error) {
    console.error("Error deleting candidate:", error);
    throw new Error("Failed to delete candidate");
  }
}

// Get all positions
export async function getAllPositions(): Promise<string[]> {
  try {
    await initializeDb();
    const positionsFile = path.join(getDbDir(), "positions.json");
    const data = await fs.readFile(positionsFile, "utf-8");
    const parsed = JSON.parse(data);
    return parsed.positions || [];
  } catch (error) {
    console.error("Error reading positions:", error);
    return [];
  }
}

// Add new position
export async function addPosition(position: string): Promise<boolean> {
  try {
    await initializeDb();
    const positions = await getAllPositions();

    if (positions.includes(position)) {
      return false; // Position already exists
    }

    positions.push(position);
    const positionsFile = path.join(getDbDir(), "positions.json");
    await fs.writeFile(positionsFile, JSON.stringify({ positions }, null, 2));
    return true;
  } catch (error) {
    console.error("Error adding position:", error);
    throw new Error("Failed to add position");
  }
}

// Calculate status summary for reports
export async function getStatusSummary(): Promise<StatusSummary> {
  try {
    const candidates = await getAllCandidates();

    return {
      applied: candidates.filter((c) => c.status === "Applied").length,
      interviewPending: candidates.filter((c) => c.status === "Interview Pending").length,
      rejected: candidates.filter((c) => c.status === "Rejected").length,
      hired: candidates.filter((c) => c.status === "Hired").length,
      total: candidates.length,
    };
  } catch (error) {
    console.error("Error calculating status summary:", error);
    return { applied: 0, interviewPending: 0, rejected: 0, hired: 0, total: 0 };
  }
}

// Get breakdown by position
export async function getPositionBreakdown(): Promise<PositionBreakdown[]> {
  try {
    const candidates = await getAllCandidates();
    const positions = await getAllPositions();

    return positions.map((position) => {
      const positionCandidates = candidates.filter((c) => c.position === position);

      return {
        position,
        total: positionCandidates.length,
        hired: positionCandidates.filter((c) => c.status === "Hired").length,
        rejected: positionCandidates.filter((c) => c.status === "Rejected").length,
        applied: positionCandidates.filter((c) => c.status === "Applied").length,
        interviewPending: positionCandidates.filter((c) => c.status === "Interview Pending").length,
      };
    });
  } catch (error) {
    console.error("Error calculating position breakdown:", error);
    return [];
  }
}

// Get candidates by date range
export async function getCandidatesByDateRange(
  startDate: string,
  endDate: string
): Promise<Candidate[]> {
  try {
    const candidates = await getAllCandidates();
    const start = new Date(startDate);
    const end = new Date(endDate);

    return candidates.filter((c) => {
      const appDate = new Date(c.applicationDate);
      return appDate >= start && appDate <= end;
    });
  } catch (error) {
    console.error("Error filtering candidates by date:", error);
    return [];
  }
}
