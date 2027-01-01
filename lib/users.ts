import type { ObjectId } from "mongodb";
import { hashPassword, type UserRole } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

export type UserDoc = {
  _id?: ObjectId;
  fullName: string;
  username: string;
  email: string;
  mobileNumber: string;
  role: UserRole;
  password: string;
  resetTokenHash?: string | null;
  resetTokenExpires?: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

let indexesEnsured = false;

export async function ensureUserIndexes(): Promise<void> {
  if (indexesEnsured) return;
  const db = await getDatabase();
  if (!db) return;

  const users = db.collection<UserDoc>("users");
  await users.createIndex({ email: 1 }, { unique: true });
  await users.createIndex({ username: 1 }, { unique: true });
  indexesEnsured = true;
}

export async function ensureInitialAdminUser(): Promise<void> {
  const db = await getDatabase();
  if (!db) return;

  await ensureUserIndexes();
  const users = db.collection<UserDoc>("users");
  const count = await users.estimatedDocumentCount();
  if (count > 0) return;

  const seedEmail = (
    process.env.ADMIN_SEED_EMAIL || "admin.karen32@gmail.com"
  )
    .trim()
    .toLowerCase();
  const seedPassword =
    process.env.ADMIN_SEED_PASSWORD?.trim() || "KarenAdmin@2027";
  const hashedPassword = await hashPassword(seedPassword);
  const now = new Date();

  await users.insertOne({
    fullName: "Karen Admin",
    username: "admin",
    email: seedEmail,
    mobileNumber: "+1 224-571-7599",
    role: "Super Admin",
    password: hashedPassword,
    resetTokenHash: null,
    resetTokenExpires: null,
    createdAt: now,
    updatedAt: now,
  });
}
