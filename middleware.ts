import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // LOCKED DURING CLOSED TESTING
  // Nobody should be able to access the login or Google sign-in flow.
  if (
    pathname === "/login" ||
    pathname.startsWith("/api/auth")
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Lock creator/founder areas as well.
  // Campaign/fundraiser routes are switched off for now while Pollacle
  // moves to the Poll Earn survey model.
  const lockedPaths = [
    "/dashboard",
    "/founder",
    "/admin",
    "/edit",
    "/fundraisers",
    "/fundraiser",
    "/f",
    "/create",
    "/api/fundraiser",
  ];

  const isLocked = lockedPaths.some(
    (path) =>
      pathname === path ||
      pathname.startsWith(`${path}/`)
  );

  if (isLocked) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Block development impersonation.
  if (pathname.startsWith("/api/dev/impersonate")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/api/auth/:path*",
    "/dashboard/:path*",
    "/founder/:path*",
    "/admin/:path*",
    "/edit/:path*",
    "/fundraisers/:path*",
    "/fundraiser/:path*",
    "/f/:path*",
    "/create/:path*",
    "/api/fundraiser/:path*",
    "/api/dev/impersonate/:path*",
  ],
};
