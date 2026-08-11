import { jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "session";

export function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "JWT_SECRET mühit dəyişəni təyin edilməyib. .env.local faylına əlavə edin."
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * Xam bir JWT sətrini doğrulayır və istifadəçi datasını qaytarır.
 * next/headers-dəki cookies() API-dən ASILI DEYİL — ona görə də həm
 * Route Handler/Server Component-də (lib/auth.js üzərindən), həm də
 * proxy.js-də (NextRequest.cookies üzərindən) eyni funksiya işlədilə bilər.
 * Etibarsız/olmayan token halında heç vaxt xəta atmır, sadəcə null qaytarır.
 */
export async function verifySessionToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      id: payload.sub,
      email: payload.email,
      fullName: payload.fullName,
    };
  } catch {
    return null;
  }
}
