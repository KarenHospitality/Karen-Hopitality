import { NextResponse } from "next/server";
import { z } from "zod";
import {
  hashPassword,
  requireAdminSession,
  requireSuperAdmin,
  USER_ROLES,
} from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { ensureUserIndexes, type UserDoc } from "@/lib/users";

const createUserSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(40)
    .regex(
      /^[a-zA-Z0-9_.-]+$/,
      "Username can only contain letters, numbers, underscores, dots, or hyphens",
    ),
  email: z.string().trim().email("Valid email is required").max(120),
  mobileNumber: z.string().trim().min(7, "Mobile number is required").max(30),
  role: z.enum(USER_ROLES),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
});

export async function GET() {
  const auth = await requireAdminSession();
  if (auth.error) return auth.error;

  const db = await getDatabase();
  if (!db) {
    return NextResponse.json(
      { error: "Database unavailable" },
      { status: 503 },
    );
  }

  const users = await db
    .collection<UserDoc>("users")
    .find(
      {},
      { projection: { password: 0, resetTokenHash: 0, resetTokenExpires: 0 } },
    )
    .sort({ createdAt: -1 })
    .toArray();

  return NextResponse.json({
    users: users.map((u) => ({
      ...u,
      _id: u._id?.toString(),
    })),
  });
}

export async function POST(request: Request) {
  const auth = await requireSuperAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid user details" },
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

    await ensureUserIndexes();

    const email = parsed.data.email.toLowerCase();
    const username = parsed.data.username.toLowerCase();

    const existing = await db.collection<UserDoc>("users").findOne({
      $or: [{ email }, { username }],
    });
    if (existing) {
      return NextResponse.json(
        { error: "A user with that email or username already exists." },
        { status: 409 },
      );
    }

    const now = new Date();
    const passwordHash = await hashPassword(parsed.data.password);
    const result = await db.collection<UserDoc>("users").insertOne({
      fullName: parsed.data.fullName,
      username,
      email,
      mobileNumber: parsed.data.mobileNumber,
      role: parsed.data.role,
      password: passwordHash,
      resetTokenHash: null,
      resetTokenExpires: null,
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json(
      {
        user: {
          _id: result.insertedId.toString(),
          fullName: parsed.data.fullName,
          username,
          email,
          mobileNumber: parsed.data.mobileNumber,
          role: parsed.data.role,
          createdAt: now,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[admin/users POST] Error:", error);
    return NextResponse.json(
      { error: "Failed to create user." },
      { status: 500 },
    );
  }
}
