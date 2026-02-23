import { NextRequest, NextResponse } from 'next/server';
import { users } from '../../data/mockData';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();
    
    // 验证参数
    if (!username || !password) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }
    
    // 查找用户
    const user = users.find(
      user => user.username === username && user.password === password
    );
    
    if (!user) {
      return NextResponse.json(
        { error: '用户名或密码错误' },
        { status: 401 }
      );
    }
    
    // 返回用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json(
      { 
        success: true, 
        user: userWithoutPassword,
        token: `mock-token-${user.id}`,
        message: '登录成功'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('登录失败:', error);
    return NextResponse.json(
      { error: '登录失败' },
      { status: 500 }
    );
  }
}