import { NextResponse } from "next/server";
import { initialBills } from "@/lib/initial-data";

export async function GET() {
  return NextResponse.json({ success: true, bills: initialBills });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      message: "Bill created",
      bill: { id: `bill_${Date.now()}`, ...body },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
