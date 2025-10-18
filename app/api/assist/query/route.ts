import { NextResponse } from 'next/server';
import { z } from 'zod';

const VehicleSchema = z
  .object({
    make: z.string().optional(),
    model: z.string().optional(),
    year: z.number().int().min(1900).max(new Date().getFullYear()).optional(),
  })
  .optional();

const BodySchema = z.object({
  text: z.string().min(1).optional(),
  imageId: z.string().optional(),
  audioId: z.string().optional(),
  obdCodes: z.array(z.string().min(3)).optional(),
  vehicle: VehicleSchema,
});

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input', issues: parsed.error.issues }, { status: 400 });
  }

  const { text, obdCodes, vehicle } = parsed.data;
  // Mock structured response
  return NextResponse.json({
    steps: [
      { title: 'Connect OBD-II', detail: 'Attach adapter and read Diagnostic Trouble Codes.' },
      { title: 'Inspect common causes', detail: 'Check vacuum leaks, MAF sensor contamination, and fuel trims.' },
      { title: 'Validate repair', detail: 'Clear DTCs and run drive cycle to confirm.' },
    ],
    citations: [
      { source: 'OEM Service Manual', url: 'https://example.com/oem-manual' },
      { source: 'TSB 21-014', url: 'https://example.com/tsb' },
    ],
    confidence: 0.86,
    safety: ['Wear eye protection', 'Use jack stands on level ground'],
    meta: { text, obdCodes, vehicle },
  });
}
