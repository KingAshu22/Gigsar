import { NextResponse } from "next/server";
import { getRequestSession } from "@/lib/session";

// Pages that need a signed-in user. Checked on the server with the signed
// session cookie, so editing localStorage no longer gets anyone in.
const PROTECTED = [/^\/user-dashboard(\/|$)/, /^\/enquiries(\/|$)/, /^\/chat(\/|$)/];

export async function middleware(req) {
  const { pathname, search } = req.nextUrl;
  if (!PROTECTED.some((re) => re.test(pathname))) return NextResponse.next();

  if (await getRequestSession(req, "user")) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/sign-in";
  url.search = `?redirect_url=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/user-dashboard/:path*", "/enquiries/:path*", "/chat/:path*"],
};
