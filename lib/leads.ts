import type { LeadEmailPayload } from "@/lib/email";
import { getDatabase } from "@/lib/mongodb";

export type LeadStatus = "New" | "Contacted" | "Qualified" | "Closed";

export type LeadDocument = LeadEmailPayload & {
  status: LeadStatus;
  isRead: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function saveLeadToDatabase(
  lead: LeadEmailPayload,
): Promise<boolean> {
  const db = await getDatabase();
  if (!db) {
    console.warn("[mongodb] MONGODB_URI is not configured; skipping DB save.");
    return false;
  }

  const now = new Date();
  await db.collection<LeadDocument>("leads").insertOne({
    ...lead,
    status: "New",
    isRead: false,
    notes: "",
    createdAt: now,
    updatedAt: now,
  });
  return true;
}
