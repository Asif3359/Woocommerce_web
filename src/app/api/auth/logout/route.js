import { NextResponse } from "next/server";
import { sessions } from "@/lib/db";

export async function POST(request) {
  try {
    const token = request.cookies.get("auth-token")?.value;

    if (token) {
      // Remove session from database
      sessions.delete({ token: token });
    }

    const response = NextResponse.json({
      message: "Logout successful",
    });

    // Clear the cookie
    response.cookies.set("auth-token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(0),
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
