import { NextResponse } from "next/server";
import { generateAIResponse } from "@/lib/ai-service";
import { initialFamily, initialExpenses, initialSavingsGoals, initialBills, initialInvestments } from "@/lib/initial-data";

export async function POST(req: Request) {
  try {
    const { prompt, apiKey } = await req.json();

    const response = await generateAIResponse(
      prompt || "Give us a financial audit",
      {
        family: initialFamily,
        expenses: initialExpenses,
        goals: initialSavingsGoals,
        bills: initialBills,
        investments: initialInvestments,
        activeUser: initialFamily.members[0],
      },
      apiKey
    );

    return NextResponse.json({
      success: true,
      message: response,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
