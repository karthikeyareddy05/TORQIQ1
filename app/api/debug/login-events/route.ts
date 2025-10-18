import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = await getDb();
    const docs = await db
      .collection('login_events')
      .find({}, { projection: { _id: 0 } })
      .sort({ at: -1 })
      .limit(10)
      .toArray();
    return NextResponse.json({ ok: true, items: docs });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || 'db error' }, { status: 500 });
  }
}
