import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { requireAdminSession } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function sanitizeSlug(name: string): string {
  const base = name.replace(/\.[^/.]+$/, "");
  return (
    base
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "image"
  );
}

export async function GET(request: Request) {
  const auth = await requireAdminSession();
  if (auth.error) return auth.error;

  const db = await getDatabase();
  if (!db) {
    return NextResponse.json(
      { error: "Database unavailable" },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim() ?? "All";
  const q = searchParams.get("q")?.trim() ?? "";

  const filter: Record<string, unknown> = {};
  if (category && category !== "All") {
    filter.category = category;
  }
  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: regex }, { altText: regex }, { filename: regex }];
  }

  const items = await db
    .collection("media")
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();

  return NextResponse.json({
    media: items.map((item) => ({
      ...item,
      _id: item._id.toString(),
    })),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminSession();
  if (auth.error) return auth.error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") ?? "").trim();
    const altText = String(formData.get("altText") ?? "").trim();
    const category = String(formData.get("category") ?? "General").trim();

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file to upload." },
        { status: 400 },
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, AVIF, or GIF images are allowed." },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 10 MB or smaller." },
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

    const buffer = Buffer.from(await file.arrayBuffer());
    const now = new Date();
    const year = String(now.getFullYear());
    const month = String(now.getMonth() + 1).padStart(2, "0");

    const slug = sanitizeSlug(title || file.name);
    const shortId = crypto.randomBytes(3).toString("hex");
    const filename = `${slug}-${shortId}.webp`;

    const relDir = path.join("uploads", year, month);
    const absDir = path.join(process.cwd(), "public", relDir);
    await fs.mkdir(absDir, { recursive: true });

    const absPath = path.join(absDir, filename);
    const webpBuffer = await sharp(buffer)
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toBuffer();

    const meta = await sharp(webpBuffer).metadata();
    await fs.writeFile(absPath, webpBuffer);

    const url = `/uploads/${year}/${month}/${filename}`;
    const doc = {
      url,
      filename,
      title: title || slug.replace(/-/g, " "),
      altText: altText || title || slug.replace(/-/g, " "),
      category: category || "General",
      width: meta.width ?? 0,
      height: meta.height ?? 0,
      sizeBytes: webpBuffer.length,
      uploadedBy: auth.user.fullName,
      createdAt: now,
      updatedAt: now,
    };

    const result = await db.collection("media").insertOne(doc);

    return NextResponse.json(
      {
        item: {
          ...doc,
          _id: result.insertedId.toString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[admin/media POST] Error:", error);
    return NextResponse.json(
      { error: "Failed to upload and optimize image." },
      { status: 500 },
    );
  }
}
