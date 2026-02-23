import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET() {
  try {
    const db = await getDatabase();
    const pets = await db.all('SELECT * FROM pets');
    return NextResponse.json(pets);
  } catch (error) {
    console.error('Error fetching pets:', error);
    return NextResponse.json({ error: 'Failed to fetch pets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const data = await request.json();
    const { user_id, name, breed, age, avatar } = data;

    const result = await db.run(
      'INSERT INTO pets (user_id, name, breed, age, avatar) VALUES (?, ?, ?, ?, ?)',
      [user_id, name, breed, age, avatar]
    );

    return NextResponse.json({ id: result.lastID, ...data });
  } catch (error) {
    console.error('Error creating pet:', error);
    return NextResponse.json({ error: 'Failed to create pet' }, { status: 500 });
  }
}