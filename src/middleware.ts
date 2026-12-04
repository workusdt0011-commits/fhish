import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const p = req.nextUrl.pathname;
  const isReturning = req.cookies.has("returning_visitor") || req.cookies.has("sid");

  // Admin protection
  if (p.startsWith("/admin") && p !== "/admin/login" && !req.auth) {
    return Response.redirect(new URL("/admin/login", req.nextUrl));
  }

  // First-time visitor flow: Redirect to signup/apply if trying to access home/login/verify
  if ((p === "/" || p === "/login" || p === "/verify") && !isReturning) {
    return NextResponse.redirect(new URL("/apply", req.nextUrl));
  }
});

export const config = { matcher: ["/", "/admin", "/admin/:path*", "/login", "/verify"] };