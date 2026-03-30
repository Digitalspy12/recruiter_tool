import { NextRequest, NextResponse } from "next/server";
import { getStatusSummary } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const summary = await getStatusSummary();

    const response: ApiResponse<typeof summary> = {
      success: true,
      data: summary,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching status summary:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to fetch status summary",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
