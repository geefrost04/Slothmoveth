import { NextResponse, type NextRequest } from 'next/server';

// นายสิบตำรวจ exams are closed for revision (Dec 2569): every police exam page shows the closed page instead.
// Notes stay open. The exam data stays in the database untouched; delete this file to reopen.
const CLOSED_POLICE_EXAMS = [
  /^\/courses\/police_admin\/(mock-test|mini-mock)(\/|$)/,
  /^\/courses\/police_admin\/[^/]+\/exams(\/|$)/,
  /^\/courses\/police_admin\/math\/set-1(\/|$)/,
  /^\/courses\/police_admin\/learn\/.+\/test(\/|$)/,
  /^\/courses\/police_admin\/learn\/review(\/|$)/,
  /^\/daily-practice(\/|$)/
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!CLOSED_POLICE_EXAMS.some((pattern) => pattern.test(pathname))) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = '/closed/police-exams';
  url.search = '';
  return NextResponse.rewrite(url, { status: 503, headers: { 'Retry-After': '604800', 'X-Robots-Tag': 'noindex' } });
}

export const config = { matcher: ['/courses/police_admin/:path*', '/daily-practice/:path*'] };
