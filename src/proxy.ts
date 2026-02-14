import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  if (process.env.NEXT_PUBLIC_DISABLE_AUTH === "true") {
    return NextResponse.next();
  }

  const isLoggedIn = req.cookies.get("session");

  if (!isLoggedIn && req.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

/* What belongs in proxy.ts (clear list) */
// Route is protected?
// Cookie exists?
// Redirect unauthenticated users
// Rewrite legacy URLs
// Enforce HTTPS

/* Does not belongs here */
// Fetch user
// Check role
// Check permissions
// Check subscription
// Load data
