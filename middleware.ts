import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple in-memory rate limiter (per-IP)
const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const LIMIT = 100; // requests per window

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

const SEC_HEADERS: Record<string, string> = {
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

function shouldBypass(req: NextRequest) {
  const p = req.nextUrl.pathname;
  // do NOT rate-limit auth or payment or Next static files
  if (p.startsWith('/api/auth')) return true;
  if (p.startsWith('/api/checkout')) return true;
  if (p.startsWith('/_next')) return true;
  if (p.startsWith('/favicon')) return true;
  return false;
}

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // Security headers
  for (const [k, v] of Object.entries(SEC_HEADERS)) res.headers.set(k, v);

  if (shouldBypass(req)) return res;

  // Rate limit
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.ip || 'local';
  const now = Date.now();
  const bucket = buckets.get(ip) || { count: 0, resetAt: now + WINDOW_MS };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + WINDOW_MS;
  }
  bucket.count += 1;
  buckets.set(ip, bucket);
  if (bucket.count > LIMIT) {
    return new NextResponse(JSON.stringify({ error: 'rate_limited', retryAfterMs: bucket.resetAt - now }), {
      status: 429,
      headers: {
        'Content-Type': 'application/json',
        ...SEC_HEADERS,
        'Retry-After': Math.ceil((bucket.resetAt - now) / 1000).toString(),
      },
    });
  }

  return res;
}

export const config = {
  matcher: [
    // apply to everything except auth/payment/next static/assets
    '/((?!api/auth|api/checkout|_next|static|.*\\.(?:png|jpg|jpeg|svg|ico|webp)$).*)',
  ],
};
