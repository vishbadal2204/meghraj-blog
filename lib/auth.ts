import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import db from "./db";

export const DEFAULT_ADMIN_EMAIL = "admin@meghrajblog.com";
export const DEFAULT_ADMIN_PASSWORD = "admin123";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

export function hashPassword(password: string) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password: string, hashedPassword: string) {
  return bcrypt.compareSync(password, hashedPassword);
}

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as { email: string; role: string };
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) {
    return null;
  }

  try {
    const payload = verifyToken(token);
    const user = db
      .prepare("SELECT id, name, email, role FROM users WHERE email = ?")
      .get(payload.email) as
      | { id: number; name: string; email: string; role: string }
      | undefined;

    return user ?? null;
  } catch {
    return null;
  }
}
