import "server-only";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import {
  SESSION_COOKIE_NAME,
  getSecretKey,
  verifySessionToken,
} from "@/lib/session";

const SESSION_TTL = "7d"; // JWT-nin özündəki "expires in"
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // eyni müddət, saniyə ilə (cookie üçün)

// ---------- Şifrələr ----------

export async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

// ---------- Sessiya (cookie-əsaslı JWT) ----------

/**
 * İstifadəçi üçün imzalanmış JWT yaradır və onu http-only cookie kimi
 * saxlayır. Yalnız Route Handler və ya Server Action daxilində
 * çağırılmalıdır (cookies().set() bunu tələb edir).
 */
export async function createSession(user) {
  const token = await new SignJWT({
    email: user.email,
    fullName: user.full_name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(user.id))
    .setIssuedAt()
    .setExpirationTime(SESSION_TTL)
    .sign(getSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/** Cookie-ni silərək istifadəçini sistemdən çıxarır. */
export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Cari sorğunun cookie-sindən sessiyanı oxuyub doğrulayır.
 * Server Component, Route Handler — hər yerdə oxumaq üçün istifadə oluna bilər.
 * Etibarsız/olmayan sessiya halında null qaytarır (heç vaxt xəta atmır).
 */
export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
