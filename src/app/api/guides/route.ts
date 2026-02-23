import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET() {
  try {
    const db = await getDatabase();
    const guides = await db.all('SELECT * FROM guides');
    return NextResponse.json(guides);
  } catch (error) {
    console.error('Error fetching guides:', error);
    return NextResponse.json({ error: 'Failed to fetch guides' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const data = await request.json();
    const { title, content, category, image } = data;

    const result = await db.run(
      'INSERT INTO guides (title, content, category, image) VALUES (?, ?, ?, ?)',
      [title, content, category, image]
    );

    return NextResponse.json({ id: result.lastID, ...data });
  } catch (error) {
    console.error('Error creating guide:', error);
    return NextResponse.json({ error: 'Failed to create guide' }, { status: 500 });
  }
}