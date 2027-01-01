import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis._mongoClientPromise = client.connect().catch((err) => {
      globalThis._mongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis._mongoClientPromise;
}

export async function getDatabase(): Promise<Db | null> {
  if (!process.env.MONGODB_URI?.trim()) {
    return null;
  }

  const client = await getClientPromise();
  const dbName = process.env.MONGODB_DB?.trim() || "karen_hospitality";
  return client.db(dbName);
}
