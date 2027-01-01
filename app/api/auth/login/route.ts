import { NextResponse } from "next/server";
import { z } from "zod";
import {
  comparePassword,
  setAuthCookie,
  signToken,
  type UserSessionPayload,
} from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { ensureInitialAdminUser, type UserDoc } from "@/lib/users";

const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Email or username is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter your email/username and password." },
        { status: 400 },
      );
    }

    const db = await getDatabase();
    if (!db) {
      return NextResponse.json(
        { error: "Database unavailable" },
        { status: 503 },
      );
    }

    await ensureInitialAdminUser();

    const identifier = parsed.data.identifier.toLowerCase();
    const user = await db.collection<UserDoc>("users").findOne({
      $or: [{ email: identifier }, { username: identifier }],
    });

    if (!user || !user._id) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 },
      );
    }

    const valid = await comparePassword(parsed.data.password, user.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 },
      );
    }

    const payload: UserSessionPayload = {
      userId: user._id.toString(),
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      mobileNumber: user.mobileNumber,
    };

    const token = signToken(payload);
    await setAuthCookie(token);

    return NextResponse.json({ user: payload });
  } catch (error) {
    console.error("[auth/login] Error:", error);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 },
    );
  }
}
