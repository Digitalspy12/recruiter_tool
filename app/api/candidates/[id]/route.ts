import { NextRequest, NextResponse } from "next/server";
import { getCandidateById, updateCandidate, deleteCandidate } from "@/lib/db";
import { validateCandidate } from "@/lib/validators";
import { ApiResponse } from "@/lib/types";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const candidate = await getCandidateById(id);

    if (!candidate) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Candidate not found",
      };
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<typeof candidate> = {
      success: true,
      data: candidate,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching candidate:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to fetch candidate",
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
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

    // Update candidate
    const updated = await updateCandidate(id, body);

    if (!updated) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Candidate not found",
      };
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<typeof updated> = {
      success: true,
      data: updated,
      message: "Candidate updated successfully",
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error updating candidate:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to update candidate",
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const deleted = await deleteCandidate(id);

    if (!deleted) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Candidate not found",
      };
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<null> = {
      success: true,
      message: "Candidate deleted successfully",
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error deleting candidate:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to delete candidate",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
