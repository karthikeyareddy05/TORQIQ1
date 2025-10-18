import { NextResponse } from 'next/server';
import { z } from 'zod';

const QuerySchema = z.object({
  lat: z.coerce.number(),
  lng: z.coerce.number(),
  keyword: z.string().optional(),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const parsed = QuerySchema.safeParse({
    lat: searchParams.get('lat'),
    lng: searchParams.get('lng'),
    keyword: searchParams.get('keyword') || undefined,
  });
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid coordinates' }, { status: 400 });
  }
  const { lat, lng, keyword } = parsed.data;

  const apiKey = process.env.MAPTILER_API_KEY;
  if (!apiKey) {
    // fallback mock when key not provided
    return NextResponse.json({
      items: [
        { id: 'mock-1', name: 'TorqIQ Service Center', distanceKm: 1.2, rating: 4.7, address: 'Main St', lat, lng },
        { id: 'mock-2', name: 'FastFix Auto', distanceKm: 3.4, rating: 4.4, address: '2nd Ave', lat: lat + 0.01, lng: lng - 0.01 },
      ],
    });
  }

  try {
    const kw = encodeURIComponent(keyword || 'car repair');
    const url = `https://api.maptiler.com/geocoding/${kw}.json?proximity=${lng},${lat}&types=poi&limit=10&key=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('maptiler_geocoding_failed');
    const json = await res.json();
    const items = (json.features || []).map((f: any) => ({
      id: f.id,
      name: f.text || f.place_name,
      rating: null,
      address: f.place_name,
      lat: f.center?.[1],
      lng: f.center?.[0],
      distanceKm: null,
    }));
    return NextResponse.json({ items });
  } catch (e: any) {
    return NextResponse.json({ error: 'maps_fetch_failed', message: e?.message }, { status: 502 });
  }
}
