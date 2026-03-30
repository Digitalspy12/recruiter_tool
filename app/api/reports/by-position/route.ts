import { NextRequest, NextResponse } from "next/server";
import { getPositionBreakdown } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const breakdown = await getPositionBreakdown();

    const response: ApiResponse<typeof breakdown> = {
      success: true,
      data: breakdown,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching position breakdown:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to fetch position breakdown",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
