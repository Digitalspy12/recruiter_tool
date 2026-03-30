import { NextRequest, NextResponse } from "next/server";
import { getAllPositions, addPosition, initializeDb } from "@/lib/db";
import { positionSchema } from "@/lib/validators";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    await initializeDb();
    const positions = await getAllPositions();

    const response: ApiResponse<typeof positions> = {
      success: true,
      data: positions,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching positions:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to fetch positions",
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { position } = body;

    // Validate position
    try {
      positionSchema.parse(position);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Invalid position name",
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Add position
    const added = await addPosition(position);

    if (!added) {
      const response: ApiResponse<null> = {
        success: false,
        error: "Position already exists",
      };
      return NextResponse.json(response, { status: 409 });
    }

    const response: ApiResponse<null> = {
      success: true,
      message: "Position added successfully",
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("Error adding position:", error);
    const response: ApiResponse<null> = {
      success: false,
      error: "Failed to add position",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
