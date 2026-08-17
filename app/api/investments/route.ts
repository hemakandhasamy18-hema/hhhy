import { NextResponse } from "next/server";
import { initialInvestments } from "@/lib/initial-data";

export async function GET() {
  return NextResponse.json({ success: true, investments: initialInvestments });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      message: "Investment asset recorded",
      asset: { id: `inv_${Date.now()}`, ...body },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
