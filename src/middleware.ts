import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes accessible only when NOT logged in
const AUTH_ROUTES = ["/auth/login", "/auth/register"];

// Route prefixes that require authentication
const PROTECTED_PREFIXES = ["/home", "/courses", "/dashboard"];

/**
 * Decode JWT payload and check expiration without verifying signature.
 * Signature verification happens on the API server — here we just guard UX.
 */
function isTokenValid(token: string): boolean {
  try {
    const [, payloadB64] = token.split(".");
    if (!payloadB64) return false;

    // atob is available in the Next.js Edge Runtime
    const payload = JSON.parse(atob(payloadB64));

    if (typeof payload.exp !== "number") return false;
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("session")?.value;
  const isLoggedIn = Boolean(token) && isTokenValid(token!);

  // ── Logged-in user hits landing or auth pages → send to dashboard ──────────
  const isAuthRoute = AUTH_ROUTES.some((r) => pathname.startsWith(r));
  const isLanding = pathname === "/";

  if (isLoggedIn && (isAuthRoute || isLanding)) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  // ── Guest hits a protected route → send to login ───────────────────────────
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));

  if (!isLoggedIn && isProtected) {
    const loginUrl = new URL("/auth/login", request.url);
    // Preserve the original destination so we can redirect back after login
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  /*
   * Run on every route except:
   * - Next.js internals (_next/static, _next/image)
   * - API routes
   * - Static files (favicon, images, fonts, etc.)
   */
  matcher: ["/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:png|jpg|jpeg|svg|webp|gif|ico|woff2?|ttf|otf)).*)"],
};
