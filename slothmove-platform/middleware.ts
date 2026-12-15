import { NextResponse, type NextRequest } from 'next/server';

// The whole นายสิบตำรวจ course (notes, exams, daily practice) is closed for revision since 15 ธ.ค. 2569:
// every URL shows the closed page. Data in the database is untouched. To reopen: delete this file and put
// 'police_admin' back in OPEN_COURSE_IDS (src/courses/registry.ts).
const CLOSED_POLICE_EXAMS = [
  /^\/courses\/police_admin(\/|$)/,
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
