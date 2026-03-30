import { NextRequest, NextResponse } from "next/server";
import { getAllCandidates } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const candidates = await getAllCandidates();

    // Build CSV headers
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Position",
      "Status",
      "Application Date",
      "Interview Date",
      "Salary",
      "Notes",
    ];

    // Build CSV rows
    const rows = candidates.map((c) => [
      c.id,
      `"${c.name}"`, // Quote names in case they contain commas
      c.email,
      c.phone || "",
      c.position,
      c.status,
      c.applicationDate,
      c.interviewDate || "",
      c.salary || "",
      `"${c.notes || ""}"`, // Quote notes in case they contain commas
    ]);

    // Combine headers and rows
    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

    // Return as CSV file
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="candidates_${new Date().toISOString().split("T")[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error("Error exporting CSV:", error);
    return NextResponse.json(
      { success: false, error: "Failed to export CSV" },
      { status: 500 }
    );
  }
}
