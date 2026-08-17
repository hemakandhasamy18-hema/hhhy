import { NextResponse } from "next/server";
import { initialFamily } from "@/lib/initial-data";

export async function GET() {
  return NextResponse.json({ success: true, family: initialFamily });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      message: "Family configuration updated",
      family: { ...initialFamily, ...body },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
