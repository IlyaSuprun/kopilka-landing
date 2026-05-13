import { NextResponse, type NextRequest } from "next/server";

const COOKIE_NAME = "kopilka_hero_variant";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const existing = request.cookies.get(COOKIE_NAME)?.value;
  if (existing === "baseline" || existing === "no_excel") {
    return NextResponse.next();
  }

  const variant = Math.random() < 0.5 ? "baseline" : "no_excel";
  const response = NextResponse.next();
  response.cookies.set(COOKIE_NAME, variant, {
    httpOnly: false,
    sameSite: "lax",
    secure: true,
    maxAge: ONE_YEAR_SECONDS,
    path: "/",
  });
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|opengraph-image|apple-icon|icon|favicon\\.ico|sitemap\\.xml|robots\\.txt|api/).*)",
  ],
};
