import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { verifyPassword, createSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Qeyd: "istifadəçi tapılmadı" və "şifrə yanlışdır" halları üçün
// QƏSDƏN eyni mesaj qaytarılır — bu, mövcud e-poçtların üçüncü şəxslər
// tərəfindən sınaqla aşkarlanmasının (user enumeration) qarşısını alır.
const INVALID_CREDENTIALS_MESSAGE = "E-poçt və ya şifrə yanlışdır.";

export async function POST(request) {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL mühit dəyişəni tapılmadı.");
    return NextResponse.json(
      { error: "Server konfiqurasiyası tamamlanmayıb." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Sorğu gövdəsi düzgün JSON formatında deyil." },
      { status: 400 }
    );
  }

  const { email, password } = body ?? {};
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return NextResponse.json(
      { error: "E-poçt və şifrənizi daxil edin." },
      { status: 400 }
    );
  }

  try {
    const sql = neon(process.env.DATABASE_URL);

    const [user] = await sql`
      SELECT id, full_name, email, password_hash
      FROM users
      WHERE email = ${normalizedEmail}
    `;

    if (!user) {
      return NextResponse.json(
        { error: INVALID_CREDENTIALS_MESSAGE },
        { status: 401 }
      );
    }

    const isValid = await verifyPassword(String(password), user.password_hash);
    if (!isValid) {
      return NextResponse.json(
        { error: INVALID_CREDENTIALS_MESSAGE },
        { status: 401 }
      );
    }

    await createSession(user);

    return NextResponse.json({
      user: { id: user.id, fullName: user.full_name, email: user.email },
    });
  } catch (error) {
    console.error("Giriş xətası:", error);
    return NextResponse.json(
      { error: "Giriş zamanı xəta baş verdi. Bir az sonra yenidən cəhd edin." },
      { status: 500 }
    );
  }
}
