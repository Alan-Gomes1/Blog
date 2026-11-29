import { NextRequest, NextResponse } from "next/server";
import { verifyJwt } from "./lib/login/manage-login";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname.startsWith("/admin/login");
  const isRootAdmin = pathname === "/admin" || pathname === "/admin/";

  const jwtSession = request.cookies.get(
    process.env.LOGIN_COOKIE_NAME || "loginSession",
  )?.value;
  const payload = await verifyJwt(jwtSession);
  const isAuthenticated = Boolean(
    payload && payload.username === process.env.LOGIN_USER,
  );

  if (isLoginPage) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/admin/post", request.url));
    }
    return NextResponse.next();
  }

  if (!isAuthenticated) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (isRootAdmin) {
    return NextResponse.redirect(new URL("/admin/post", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
