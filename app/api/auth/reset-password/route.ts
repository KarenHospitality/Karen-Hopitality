import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import type { UserDoc } from "@/lib/users";

const resetSchema = z.object({
  token: z.string().min(10, "Invalid reset token"),
  email: z.string().trim().email("Invalid email address"),
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(128),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid reset request." },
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

    const tokenHash = crypto
      .createHash("sha256")
      .update(parsed.data.token)
      .digest("hex");

    const user = await db.collection<UserDoc>("users").findOne({
      email: parsed.data.email.toLowerCase(),
      resetTokenHash: tokenHash,
      resetTokenExpires: { $gt: new Date() },
    });

    if (!user || !user._id) {
      return NextResponse.json(
        { error: "Reset link is invalid or has expired." },
        { status: 400 },
      );
    }

    const passwordHash = await hashPassword(parsed.data.newPassword);
    await db.collection<UserDoc>("users").updateOne(
      { _id: user._id },
      {
        $set: {
          password: passwordHash,
          resetTokenHash: null,
          resetTokenExpires: null,
          updatedAt: new Date(),
        },
      },
    );

    return NextResponse.json({ message: "Password updated successfully." });
  } catch (error) {
    console.error("[auth/reset-password] Error:", error);
    return NextResponse.json(
      { error: "Failed to reset password." },
      { status: 500 },
    );
  }
}
