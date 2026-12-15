import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB_NAME?.trim() || "rankorbit";
const email = (process.env.ADMIN_EMAIL || "admin@rankorbit.dev").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";

if (!uri?.startsWith("mongodb")) {
  console.error("Set MONGODB_URI to your Atlas connection string.");
  process.exit(1);
}

if (!password) {
  console.error("Set ADMIN_PASSWORD for the seed.");
  process.exit(1);
}

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
});

await client.connect();
const db = client.db(dbName);
const passwordHash = await bcrypt.hash(password, 10);
const now = new Date();

await db.collection("admins").updateOne(
  { email },
  {
    $set: { email, passwordHash, updatedAt: now },
    $setOnInsert: { createdAt: now },
  },
  { upsert: true },
);

await db.collection("admins").createIndex({ email: 1 }, { unique: true });

const saved = await db.collection("admins").findOne({ email });
console.log("Admin seeded:", {
  email: saved?.email,
  id: saved?._id?.toString(),
  db: dbName,
});

await client.close();
