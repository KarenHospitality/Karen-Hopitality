import fs from "node:fs/promises";
import path from "node:path";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

const updateMediaSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  altText: z.string().trim().min(1).max(200).optional(),
  category: z.string().trim().min(1).max(50).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminSession();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid media ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = updateMediaSchema.safeParse(body);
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

    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (parsed.data.title !== undefined) updates.title = parsed.data.title;
    if (parsed.data.altText !== undefined) updates.altText = parsed.data.altText;
    if (parsed.data.category !== undefined) {
      updates.category = parsed.data.category;
    }

    const updated = await db
      .collection("media")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updates },
        { returnDocument: "after" },
      );

    if (!updated) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    return NextResponse.json({
      item: { ...updated, _id: updated._id.toString() },
    });
  } catch (error) {
    console.error("[admin/media PATCH] Error:", error);
    return NextResponse.json(
      { error: "Failed to update image details." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdminSession();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid media ID" }, { status: 400 });
  }

  const db = await getDatabase();
  if (!db) {
    return NextResponse.json(
      { error: "Database unavailable" },
      { status: 503 },
    );
  }

  const doc = await db.collection("media").findOne({ _id: new ObjectId(id) });
  if (!doc) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  await db.collection("media").deleteOne({ _id: new ObjectId(id) });

  if (typeof doc.url === "string" && doc.url.startsWith("/uploads/")) {
    const absPath = path.join(
      process.cwd(),
      "public",
      doc.url.replace(/^\/+/, ""),
    );
    await fs.unlink(absPath).catch(() => {});
  }

  return NextResponse.json({ ok: true });
}
