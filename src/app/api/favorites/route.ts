import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const favorites = await db.all(
      `SELECT g.* FROM guides g
       JOIN favorites f ON g.id = f.guide_id
       WHERE f.user_id = ?`,
      [userId]
    );

    return NextResponse.json(favorites);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    return NextResponse.json({ error: 'Failed to fetch favorites' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const data = await request.json();
    const { user_id, guide_id } = data;

    try {
      const result = await db.run(
        'INSERT INTO favorites (user_id, guide_id) VALUES (?, ?)',
        [user_id, guide_id]
      );
      return NextResponse.json({ id: result.lastID, ...data });
    } catch (error: any) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return NextResponse.json({ error: 'Already favorited' }, { status: 400 });
      }
      throw error;
    }
  } catch (error) {
    console.error('Error adding favorite:', error);
    return NextResponse.json({ error: 'Failed to add favorite' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const db = await getDatabase();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');
    const guideId = searchParams.get('guide_id');

    if (!userId || !guideId) {
      return NextResponse.json({ error: 'User ID and Guide ID are required' }, { status: 400 });
    }

    await db.run(
      'DELETE FROM favorites WHERE user_id = ? AND guide_id = ?',
      [userId, guideId]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing favorite:', error);
    return NextResponse.json({ error: 'Failed to remove favorite' }, { status: 500 });
  }
}