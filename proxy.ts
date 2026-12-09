import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';

// The two HTML entry points render per request on the hosted Next.js build.
// The static GitHub Pages export never runs this proxy.
export function proxy(request: NextRequest) {
  const nonce = randomBytes(18).toString('base64');
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'nonce-" + nonce + "'",
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https:",
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join('; ');
  const headers = new Headers(request.headers);
  // Overwrite client-supplied values; Next reads the request CSP to nonce its scripts.
  headers.set('x-nonce', nonce);
  headers.set('content-security-policy', policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = { matcher: ['/', '/zh-CN'] };
