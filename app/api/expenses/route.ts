import { NextResponse } from "next/server";
import { initialExpenses } from "@/lib/initial-data";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: initialExpenses,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newExpense = {
      id: `exp_${Date.now()}`,
      ...body,
      date: body.date || new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Expense logged successfully",
      data: newExpense,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add expense" },
      { status: 400 }
    );
  }
}
