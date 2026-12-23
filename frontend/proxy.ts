import { type NextRequest, NextResponse } from 'next/server';

/** Forwards browser API calls to NestJS. Read on each request, so one build works in any environment. */
export function proxy(request: NextRequest) {
  const target = process.env.API_INTERNAL_URL ?? 'http://127.0.0.1:4000';
  return NextResponse.rewrite(new URL(request.nextUrl.pathname + request.nextUrl.search, target));
}

export const config = { matcher: '/api/v1/:path*' };
