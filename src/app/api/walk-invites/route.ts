import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET() {
  try {
    const db = await getDatabase();
    const invites = await db.all('SELECT * FROM walk_invites');
    return NextResponse.json(invites);
  } catch (error) {
    console.error('Error fetching walk invites:', error);
    return NextResponse.json({ error: 'Failed to fetch walk invites' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const data = await request.json();
    const { user_id, nickname, pet, time, location, type, price, hours } = data;

    const result = await db.run(
      'INSERT INTO walk_invites (user_id, nickname, pet, time, location, type, price, hours) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [user_id, nickname, pet, time, location, type, price, hours]
    );

    return NextResponse.json({ id: result.lastID, ...data });
  } catch (error) {
    console.error('Error creating walk invite:', error);
    return NextResponse.json({ error: 'Failed to create walk invite' }, { status: 500 });
  }
}