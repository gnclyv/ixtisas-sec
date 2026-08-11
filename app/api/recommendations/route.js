import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import {
  CHANCE_ZONE,
  MAX_POSSIBLE_SCORE,
  VALID_GROUP_VALUES,
} from "@/lib/constants";

// Bu route hər sorğuda verilənlər bazasına canlı müraciət edir —
// nəticələr heç vaxt keşlənməməlidir, çünki bal/qrup kombinasiyası
// hər dəfə fərqli ola bilər.
export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL mühit dəyişəni tapılmadı.");
    return NextResponse.json(
      {
        error:
          "Server konfiqurasiyası tamamlanmayıb: DATABASE_URL mühit dəyişəni təyin edilməyib.",
      },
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

  const { score, group } = body ?? {};
  const numericScore = Number(score);

  // --- Validasiya ---
  if (score === undefined || score === null || score === "" || Number.isNaN(numericScore)) {
    return NextResponse.json(
      { error: "Zəhmət olmasa düzgün bal daxil edin." },
      { status: 400 }
    );
  }

  if (numericScore < 0 || numericScore > MAX_POSSIBLE_SCORE) {
    return NextResponse.json(
      { error: `Bal 0 ilə ${MAX_POSSIBLE_SCORE} arasında olmalıdır.` },
      { status: 400 }
    );
  }

  if (!group || !VALID_GROUP_VALUES.includes(group)) {
    return NextResponse.json(
      { error: "Zəhmət olmasa siyahıdan ixtisas qrupu seçin." },
      { status: 400 }
    );
  }

  // Şans zonası: istifadəçinin balından maksimum CHANCE_ZONE bal yuxarı
  // olan keçid balına malik ixtisaslar da nəticələrə daxil edilir.
  const upperBound = numericScore + CHANCE_ZONE;

  try {
    const sql = neon(process.env.DATABASE_URL);

    const specialties = await sql`
      SELECT
        id,
        university,
        faculty,
        specialty_name,
        group_name,
        min_score,
        city,
        description
      FROM specialties
      WHERE group_name = ${group}
        AND min_score <= ${upperBound}
      ORDER BY min_score DESC
      LIMIT 50
    `;

    return NextResponse.json({
      userScore: numericScore,
      group,
      count: specialties.length,
      specialties,
    });
  } catch (error) {
    console.error("Neon sorğu xətası:", error);
    return NextResponse.json(
      {
        error:
          "Verilənlər bazasına qoşularkən xəta baş verdi. Bir az sonra yenidən cəhd edin.",
      },
      { status: 500 }
    );
  }
}
