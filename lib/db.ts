import { MongoClient, Db } from 'mongodb';

let client: MongoClient | null = null;
let db: Db | null = null;

export async function getDb(): Promise<Db> {
  if (db) return db;
  const uri = process.env.MONGODB_URI;
  const name = process.env.MONGODB_DB || 'app';
  if (!uri) throw new Error('Missing MONGODB_URI env');
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(name);
  return db;
}

export async function logSignIn(data: { email?: string | null; name?: string | null; provider?: string; at: Date; }): Promise<void> {
  const database = await getDb();
  await database.collection('login_events').insertOne({ ...data });
}
