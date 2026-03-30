import { NextRequest, NextResponse } from "next/server";
import { initializeDb, createCandidate } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    await initializeDb();

    // Add sample candidates for demo purposes
    const sampleCandidates = [
      {
        name: "Ahmed Hassan",
        email: "ahmed.hassan@email.com",
        phone: "+92-300-1234567",
        position: "Software Engineer",
        applicationDate: "2026-03-20",
        interviewDate: "2026-03-25",
        status: "Interview Pending" as const,
        notes: "Strong backend development skills",
      },
      {
        name: "Fatima Khan",
        email: "fatima.khan@email.com",
        phone: "+92-301-9876543",
        position: "HR Manager",
        applicationDate: "2026-03-18",
        status: "Applied" as const,
        notes: "Experienced in recruitment",
      },
      {
        name: "Muhammad Ali",
        email: "m.ali@email.com",
        position: "Data Analyst",
        applicationDate: "2026-03-15",
        status: "Hired" as const,
        salary: 120000,
        notes: "Joined recently",
      },
    ];

    for (const candidate of sampleCandidates) {
      await createCandidate(candidate);
    }

    return NextResponse.json({
      success: true,
      message: "Database initialized with sample data",
    });
  } catch (error) {
    console.error("Error initializing database:", error);
    return NextResponse.json(
      { success: false, error: "Failed to initialize database" },
      { status: 500 }
    );
  }
}
