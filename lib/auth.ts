import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export const TOKEN_NAME = "kh_admin_token";

export const USER_ROLES = [
  "Super Admin",
  "Manager",
  "Editor",
  "Viewer",
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface UserSessionPayload {
  userId: string;
  email: string;
  username: string;
  fullName: string;
  role: UserRole;
  mobileNumber?: string;
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return secret;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(
  password: string,
  hashed: string,
): Promise<boolean> {
  return bcrypt.compare(password, hashed);
}

export function signToken(payload: UserSessionPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "30d" });
}

export function verifyToken(token: string): UserSessionPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as UserSessionPayload;
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<UserSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

export async function removeAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({
    name: TOKEN_NAME,
    path: "/",
  });
}

export async function requireAdminSession(): Promise<
  | { user: UserSessionPayload; error?: never }
  | { user?: never; error: NextResponse }
> {
  const session = await getSessionUser();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const db = await getDatabase();
  if (!db) {
    return {
      error: NextResponse.json(
        { error: "Database unavailable" },
        { status: 503 },
      ),
    };
  }

  if (!ObjectId.isValid(session.userId)) {
    return {
      error: NextResponse.json({ error: "Invalid session" }, { status: 401 }),
    };
  }

  const dbUser = await db.collection("users").findOne(
    { _id: new ObjectId(session.userId) },
    { projection: { password: 0, resetTokenHash: 0, resetTokenExpires: 0 } },
  );

  if (!dbUser) {
    return {
      error: NextResponse.json(
        { error: "Account no longer exists" },
        { status: 401 },
      ),
    };
  }

  return {
    user: {
      userId: dbUser._id.toString(),
      email: String(dbUser.email),
      username: String(dbUser.username),
      fullName: String(dbUser.fullName),
      role: dbUser.role as UserRole,
      mobileNumber: dbUser.mobileNumber
        ? String(dbUser.mobileNumber)
        : undefined,
    },
  };
}

export async function requireSuperAdmin(): Promise<
  | { user: UserSessionPayload; error?: never }
  | { user?: never; error: NextResponse }
> {
  const auth = await requireAdminSession();
  if (auth.error) return auth;

  if (auth.user.role !== "Super Admin") {
    return {
      error: NextResponse.json(
        { error: "Forbidden: Super Admin access required" },
        { status: 403 },
      ),
    };
  }

  return auth;
}
