import { NextResponse } from 'next/server';
import { Pool } from 'pg';

// Neon Tech Postgres bağlantısı
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const group = searchParams.get('group');
  const score = searchParams.get('score');

  if (!group || !score) {
    return NextResponse.json({ error: 'Qrup və bal daxil edilməlidir' }, { status: 400 });
  }

  try {
    // SQL funksiyamızı çağırırıq
    const query = 'SELECT * FROM search_specialties($1, $2)';
    const values = [group, parseFloat(score)];
    
    const { rows } = await pool.query(query, values);
    
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Xəta:', error);
    return NextResponse.json({ error: 'Server xətası baş verdi' }, { status: 500 });
  }
}
