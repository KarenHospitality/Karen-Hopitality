import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sendPasswordResetEmail } from "@/lib/email";
import { getDatabase } from "@/lib/mongodb";
import { ensureInitialAdminUser, type UserDoc } from "@/lib/users";

const forgotSchema = z.object({
  identifier: z.string().trim().min(1, "Email, username, or mobile is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter your email, username, or mobile number." },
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

    const rawIdentifier = parsed.data.identifier;
    const lowered = rawIdentifier.toLowerCase();

    const user = await db.collection<UserDoc>("users").findOne({
      $or: [
        { email: lowered },
        { username: lowered },
        { mobileNumber: rawIdentifier },
      ],
    });

    if (user && user._id) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expires = new Date(Date.now() + 60 * 60 * 1000);

      await db.collection<UserDoc>("users").updateOne(
        { _id: user._id },
        {
          $set: {
            resetTokenHash: tokenHash,
            resetTokenExpires: expires,
            updatedAt: new Date(),
          },
        },
      );

      const origin = new URL(request.url).origin;
      const resetUrl = `${origin}/reset-password?token=${encodeURIComponent(
        rawToken,
      )}&email=${encodeURIComponent(user.email)}`;

      await sendPasswordResetEmail({
        to: user.email,
        fullName: user.fullName,
        resetUrl,
      });
    }

    return NextResponse.json({
      message:
        "If an account matches those details, a password reset link has been sent to the registered email address.",
    });
  } catch (error) {
    console.error("[auth/forgot-password] Error:", error);
    return NextResponse.json(
      { error: "Unable to process password reset request." },
      { status: 500 },
    );
  }
}
