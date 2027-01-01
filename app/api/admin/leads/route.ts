import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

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
  const q = searchParams.get("q")?.trim() ?? "";
  const status = searchParams.get("status")?.trim() ?? "all";
  const readFilter = searchParams.get("read")?.trim() ?? "all";

  const filter: Record<string, unknown> = {};

  if (status && status !== "all") {
    filter.status = status;
  }

  if (readFilter === "unread") {
    filter.isRead = { $ne: true };
  } else if (readFilter === "read") {
    filter.isRead = true;
  }

  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { name: regex },
      { email: regex },
      { phone: regex },
      { location: regex },
      { restaurantName: regex },
      { message: regex },
    ];
  }

  const leads = await db
    .collection("leads")
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();

  return NextResponse.json({
    leads: leads.map((item) => ({
      ...item,
      _id: item._id.toString(),
      status: item.status || "New",
      isRead: Boolean(item.isRead),
      notes: item.notes || "",
    })),
  });
}
