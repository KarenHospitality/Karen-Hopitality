import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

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

  const [
    totalLeads,
    unreadLeads,
    totalUsers,
    totalMedia,
    recentLeads,
  ] = await Promise.all([
    db.collection("leads").countDocuments(),
    db.collection("leads").countDocuments({ isRead: { $ne: true } }),
    db.collection("users").countDocuments(),
    db.collection("media").countDocuments(),
    db
      .collection("leads")
      .find({})
      .sort({ createdAt: -1 })
      .limit(6)
      .toArray(),
  ]);

  return NextResponse.json({
    stats: {
      totalLeads,
      unreadLeads,
      totalUsers,
      totalMedia,
    },
    recentLeads: recentLeads.map((item) => ({
      ...item,
      _id: item._id.toString(),
      status: item.status || "New",
      isRead: Boolean(item.isRead),
    })),
  });
}
