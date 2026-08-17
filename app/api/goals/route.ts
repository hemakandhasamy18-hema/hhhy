import { NextResponse } from "next/server";
import { initialSavingsGoals } from "@/lib/initial-data";

export async function GET() {
  return NextResponse.json({ success: true, goals: initialSavingsGoals });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      message: "Goal saved",
      goal: { id: `goal_${Date.now()}`, ...body },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
