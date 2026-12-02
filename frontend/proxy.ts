import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin-login')) {
    return NextResponse.next();
  }

  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  if (!isAdminRoute) return NextResponse.next();

  const authCookie = request.cookies.get('admin_auth')?.value || request.cookies.get('admin_token')?.value;

  if (!authCookie) {
    return NextResponse.redirect(new URL('/admin-login', request.url));
  }

  const parts = authCookie.split('.');
  if (parts.length !== 3) {
    return NextResponse.redirect(new URL('/admin-login', request.url));
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
