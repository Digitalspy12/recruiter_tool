import { NextRequest, NextResponse } from "next/server";
import { getAllCandidates, createCandidate, initializeDb } from "@/lib/db";
import { validateCandidate } from "@/lib/validators";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    await initializeDb();
    const candidates = await getAllCandidates();

    // Get query parameters for filtering
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const position = searchParams.get("position");
    const search = searchParams.get("search");

    let filtered = candidates;

    // Filter by status
    if (status) {
      filtered = filtered.filter((c) => c.status === status);
    }

    // Filter by position
    if (position) {
      filtered = filtered.filter((c) => c.position === position);
    }

    // Search by name or email
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchLower) ||
          c.email.toLowerCase().includes(searchLower)
      );
    }

    // Sort by creation date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const response: ApiResponse<typeof filtered> = {
      success: true,
      data: filtered,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching candidates:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to fetch candidates",
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate input
    const validation = validateCandidate(body);
    if (!validation.valid) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Validation failed",
        message: JSON.stringify(validation.errors),
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Create candidate
    const candidate = await createCandidate(body);

    const response: ApiResponse<typeof candidate> = {
      success: true,
      data: candidate,
      message: "Candidate created successfully",
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("Error creating candidate:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to create candidate",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
