import { MongoClient, type Db } from "mongodb";
import { mkdirSync } from "node:fs";
import path from "node:path";

declare global {
  // eslint-disable-next-line no-var
  var __rankOrbitMongo:
    | {
        client: MongoClient;
        db: Db;
        uri: string;
        indexed?: boolean;
      }
    | undefined;
  // eslint-disable-next-line no-var
  var __rankOrbitMemoryMongo: { uri: string } | undefined;
}

const DB_NAME = process.env.MONGODB_DB_NAME?.trim() || "rankorbit";

async function createLocalMemoryUri(): Promise<string> {
  if (global.__rankOrbitMemoryMongo?.uri) {
    return global.__rankOrbitMemoryMongo.uri;
  }

  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const dbPath = path.join(process.cwd(), ".data", "mongo");
  mkdirSync(dbPath, { recursive: true });

  const mongod = await MongoMemoryServer.create({
    instance: {
      dbName: DB_NAME,
      dbPath,
      storageEngine: "wiredTiger",
    },
  });

  const uri = mongod.getUri();
  global.__rankOrbitMemoryMongo = { uri };
  return uri;
}

/** Trim whitespace/quotes people often paste into Vercel env values. */
function normalizeMongoUri(raw: string | undefined): string {
  if (!raw) return "";
  return raw
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .trim();
}

export function isMongoConfigured(): boolean {
  const uri = normalizeMongoUri(process.env.MONGODB_URI);
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

async function resolveMongoUri(): Promise<string> {
  const configured = normalizeMongoUri(process.env.MONGODB_URI);

  if (configured) {
    if (
      !configured.startsWith("mongodb://") &&
      !configured.startsWith("mongodb+srv://")
    ) {
      throw new Error(
        'MONGODB_URI is invalid. It must start with "mongodb://" or "mongodb+srv://". Check the Vercel env value (no quotes, no missing prefix).',
      );
    }
    return configured;
  }

  // Vercel / production cannot run mongodb-memory-server.
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    throw new Error(
      "MONGODB_URI is missing. Add a MongoDB Atlas connection string in Vercel env vars.",
    );
  }

  // Local free MongoDB binary — no Atlas account needed for development.
  return createLocalMemoryUri();
}

async function ensureIndexes(db: Db): Promise<void> {
  try {
    await db.collection("blogs").createIndexes([
      { key: { slug: 1 }, unique: true, name: "blogs_slug_unique" },
      { key: { status: 1, createdAt: -1 }, name: "blogs_status_created" },
      { key: { updatedAt: -1 }, name: "blogs_updated" },
    ]);
  } catch (error) {
    // Indexes are optional for page load — don't block the site.
    console.error("[mongo] index ensure failed:", error);
  }
}

export async function getDb(): Promise<Db> {
  const uri = await resolveMongoUri();
  const cached = global.__rankOrbitMongo;
  if (cached?.uri === uri) {
    return cached.db;
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
    socketTimeoutMS: 10000,
    maxPoolSize: 5,
  });

  await client.connect();
  const db = client.db(DB_NAME);

  global.__rankOrbitMongo = { client, db, uri, indexed: false };
  // Don't block first page render on index creation.
  void ensureIndexes(db).then(() => {
    if (global.__rankOrbitMongo?.uri === uri) {
      global.__rankOrbitMongo.indexed = true;
    }
  });

  return db;
}
