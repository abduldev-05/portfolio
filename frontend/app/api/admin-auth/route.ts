import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const COOKIE_NAME = 'admin_auth';
const TOKEN_COOKIE_NAME = 'admin_token';
const API_BASE =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000/api/v1';
const SECRET_KEY = (
  process.env.SECRET_KEY || 'your-secret-key-minimum-32-characters-long'
).trim();
const FALLBACK_PASSWORD = (process.env.ADMIN_PASSWORD || '').trim();

export const dynamic = 'force-dynamic';

function createFallbackJwt(): string {
  const header = Buffer.from(
    JSON.stringify({ alg: 'HS256', typ: 'JWT' })
  ).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      sub: 'admin',
      role: 'admin',
      iat: now,
      exp: now + 60 * 60 * 8,
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${header}.${payload}`)
    .digest('base64url');
  return `${header}.${payload}.${signature}`;
}

function isValidLocalPassword(trimmedPassword: string): boolean {
  const configured = (process.env.ADMIN_PASSWORD || FALLBACK_PASSWORD).trim();
  if (!trimmedPassword || !configured) {
    return false;
  }
  const inputBuf = Buffer.from(trimmedPassword, 'utf8');
  const expectedBuf = Buffer.from(configured, 'utf8');
  if (inputBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(inputBuf, expectedBuf);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawPassword = typeof body?.password === 'string' ? body.password : '';
    const trimmedPassword = rawPassword.trim();

    if (!trimmedPassword) {
      return NextResponse.json(
        { error: 'Password is required' },
        {
          status: 400,
          headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
        }
      );
    }

    let accessToken = '';

    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify({ password: trimmedPassword }),
      });

      const result = await res.json().catch(() => null);
      const extracted = result?.data?.access_token || result?.access_token;

      if (res.ok && extracted) {
        accessToken = extracted;
      }
    } catch {
      accessToken = '';
    }

    if (!accessToken && isValidLocalPassword(trimmedPassword)) {
      accessToken = createFallbackJwt();
    }

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Invalid password' },
        {
          status: 401,
          headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
        }
      );
    }

    const response = NextResponse.json(
      { success: true, token: accessToken },
      {
        headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      }
    );

    response.cookies.set(COOKIE_NAME, accessToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    response.cookies.set(TOKEN_COOKIE_NAME, accessToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Authentication service unavailable' },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json(
    { success: true },
    {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    }
  );
  response.cookies.delete(COOKIE_NAME);
  response.cookies.delete(TOKEN_COOKIE_NAME);
  return response;
}
