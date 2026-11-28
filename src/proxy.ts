import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // Canonical host: 301 www -> bare host so Google doesn't split the site in two.
  const host = request.headers.get('host') || '';
  if (host.startsWith('www.')) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    // Use hostname (not host) and clear the port: the host setter keeps an
    // existing port, which behind a proxy would leak the internal port.
    url.hostname = host.replace(/^www\./, '').split(':')[0];
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  const isMaintenanceMode =
    process.env.MAINTENANCE_MODE === 'true' ||
    process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true';

  if (isMaintenanceMode) {
    const { pathname } = request.nextUrl;

    // 1. Bypass static assets, images, next internal files, and the maintenance page itself
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/images') ||
      pathname.startsWith('/favicon') ||
      pathname === '/maintenance.html' ||
      pathname.includes('.')
    ) {
      return NextResponse.next();
    }

    // 2. For API requests, return a clean 503 JSON response
    if (pathname.startsWith('/api')) {
      return new NextResponse(
        JSON.stringify({ error: 'Service under maintenance. Please try again later.' }),
        {
          status: 503,
          headers: {
            'content-type': 'application/json',
          },
        }
      );
    }

    // 3. For all other page requests, rewrite (serve) the static maintenance.html
    // Use rewrite so the URL doesn't change, which is better for user experience and SEO
    return NextResponse.rewrite(new URL('/maintenance.html', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
