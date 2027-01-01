import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword, requireSuperAdmin, USER_ROLES } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import type { UserDoc } from "@/lib/users";

const updateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  mobileNumber: z.string().trim().min(7).max(30).optional(),
  role: z.enum(USER_ROLES).optional(),
  password: z.string().min(8).max(128).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireSuperAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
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

    const updates: Partial<UserDoc> = { updatedAt: new Date() };
    if (parsed.data.fullName !== undefined) {
      updates.fullName = parsed.data.fullName;
    }
    if (parsed.data.mobileNumber !== undefined) {
      updates.mobileNumber = parsed.data.mobileNumber;
    }
    if (parsed.data.role !== undefined) {
      updates.role = parsed.data.role;
    }
    if (parsed.data.password !== undefined) {
      updates.password = await hashPassword(parsed.data.password);
    }

    const updated = await db
      .collection<UserDoc>("users")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updates },
        {
          returnDocument: "after",
          projection: { password: 0, resetTokenHash: 0, resetTokenExpires: 0 },
        },
      );

    if (!updated) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      user: { ...updated, _id: updated._id?.toString() },
    });
  } catch (error) {
    console.error("[admin/users PATCH] Error:", error);
    return NextResponse.json(
      { error: "Failed to update user." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireSuperAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }

  if (id === auth.user.userId) {
    return NextResponse.json(
      { error: "You cannot delete your own active account." },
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

  const result = await db
    .collection("users")
    .deleteOne({ _id: new ObjectId(id) });
  if (result.deletedCount === 0) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
