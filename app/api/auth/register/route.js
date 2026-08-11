import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { hashPassword, createSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  const { fullName, email, password } = body ?? {};

  // --- Validasiya ---
  if (!fullName || String(fullName).trim().length < 2) {
    return NextResponse.json(
      { error: "Zəhmət olmasa adınızı və soyadınızı daxil edin." },
      { status: 400 }
    );
  }

  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return NextResponse.json(
      { error: "Zəhmət olmasa düzgün e-poçt ünvanı daxil edin." },
      { status: 400 }
    );
  }

  if (!password || String(password).length < 8) {
    return NextResponse.json(
      { error: "Şifrə ən azı 8 simvoldan ibarət olmalıdır." },
      { status: 400 }
    );
  }

  try {
    const sql = neon(process.env.DATABASE_URL);

    const existing = await sql`
      SELECT id FROM users WHERE email = ${normalizedEmail}
    `;
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Bu e-poçt ünvanı ilə artıq hesab mövcuddur." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(String(password));

    const [user] = await sql`
      INSERT INTO users (full_name, email, password_hash)
      VALUES (${String(fullName).trim()}, ${normalizedEmail}, ${passwordHash})
      RETURNING id, full_name, email
    `;

    await createSession(user);

    return NextResponse.json(
      { user: { id: user.id, fullName: user.full_name, email: user.email } },
      { status: 201 }
    );
  } catch (error) {
    // 23505 = Postgres unique_violation — iki eyni sorğu eyni anda gəlsə belə qorunur
    if (error?.code === "23505") {
      return NextResponse.json(
        { error: "Bu e-poçt ünvanı ilə artıq hesab mövcuddur." },
        { status: 409 }
      );
    }
    console.error("Qeydiyyat xətası:", error);
    return NextResponse.json(
      { error: "Qeydiyyat zamanı xəta baş verdi. Bir az sonra yenidən cəhd edin." },
      { status: 500 }
    );
  }
}
