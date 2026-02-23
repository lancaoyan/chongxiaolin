import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export async function GET() {
  try {
    const db = await getDatabase();
    const orders = await db.all('SELECT * FROM orders');
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase();
    const data = await request.json();
    const { user_id, walker_id, walker_name, time, price } = data;

    const result = await db.run(
      'INSERT INTO orders (user_id, walker_id, walker_name, time, price) VALUES (?, ?, ?, ?, ?)',
      [user_id, walker_id, walker_name, time, price]
    );

    return NextResponse.json({ id: result.lastID, ...data });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}