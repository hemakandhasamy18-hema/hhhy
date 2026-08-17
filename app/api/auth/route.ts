import { NextResponse } from "next/server";
import { initialFamily } from "@/lib/initial-data";

export async function POST(req: Request) {
  try {
    const { action, email, password, name, role } = await req.json();

    if (action === "login") {
      return NextResponse.json({
        success: true,
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.finfam_mock_token",
        refreshToken: "refresh_finfam_mock_token_9918",
        user: initialFamily.members[0],
      });
    }

    if (action === "register") {
      const newUser = {
        id: `usr_${Date.now()}`,
        name: name || "Family Member",
        email: email || "user@finfam.ai",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        role: role || "PARENT",
        walletBalance: 50000,
        monthlyBudget: 40000,
      };

      return NextResponse.json({
        success: true,
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.finfam_mock_token",
        refreshToken: "refresh_finfam_mock_token_9918",
        user: newUser,
      });
    }

    return NextResponse.json({ success: true, message: "Authorized" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
