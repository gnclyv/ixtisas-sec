import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

// Girişsiz istifadəçinin də əl çata biləcəyi yeganə səhifələr.
const PUBLIC_PATHS = ["/login", "/register"];

export default async function proxy(request) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);

  const isPublicPath = PUBLIC_PATHS.includes(pathname);
  const isApiRequest = pathname.startsWith("/api/");

  // Giriş edilməyib və qorunan bir səhifə/API-yə müraciət olunur
  if (!session && !isPublicPath) {
    if (isApiRequest) {
      return NextResponse.json(
        { error: "Bu əməliyyat üçün daxil olmalısınız." },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Artıq giriş edilib, amma yenidən login/register səhifəsinə cəhd olunur
  if (session && isPublicPath) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Next.js daxili fayllarını (_next/*), favicon-u və statik şəkilləri
// yoxlamadan keçirir — yalnız real səhifə/API sorğuları proxy-dən keçir.
export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
