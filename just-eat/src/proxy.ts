import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isLocale, negotiateLocale } from './i18n/locales';

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split('/')[1];

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const locale = negotiateLocale(request.headers.get('accept-language'));
  const target = pathname === '/' ? '/create-account' : pathname;
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${target}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
