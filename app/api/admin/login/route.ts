import { NextResponse } from "next/server";
import db from "../../../../lib/db";
import { DEFAULT_ADMIN_EMAIL, verifyPassword, signToken } from "../../../../lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  const user = db
    .prepare("SELECT id, email, password, role FROM users WHERE email = ?")
    .get(email) as
    | { id: number; email: string; password: string; role: string }
    | undefined;

  if (!user || user.email !== DEFAULT_ADMIN_EMAIL || !verifyPassword(password, user.password)) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
  }

  const token = signToken({ email: user.email, role: user.role });

  const response = NextResponse.json({ ok: true, message: "Signed in successfully." });
  response.cookies.set("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
