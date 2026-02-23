import { NextRequest, NextResponse } from 'next/server';

interface User {
  id: number;
  username: string;
  password: string;
  nickname: string;
  avatar: string;
  community: string;
}

// 模拟数据库
let users: User[] = [
  {
    id: 1,
    username: 'user1',
    password: 'password123',
    nickname: '我的账户',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
    community: '阳光花园'
  }
];

export async function GET(request: NextRequest) {
  try {
    // 从请求头获取token
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '缺少授权token' },
        { status: 401 }
      );
    }
    
    // 从token中提取用户ID
    const userId = parseInt(token.replace('mock-token-', ''));
    
    if (isNaN(userId)) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }
    
    // 查找用户
    const user = users.find(user => user.id === userId);
    
    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 404 }
      );
    }
    
    // 返回用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json(
      { 
        success: true, 
        user: userWithoutPassword
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取用户信息失败:', error);
    return NextResponse.json(
      { error: '获取用户信息失败' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    // 从请求头获取token
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json(
        { error: '缺少授权token' },
        { status: 401 }
      );
    }
    
    // 从token中提取用户ID
    const userId = parseInt(token.replace('mock-token-', ''));
    
    if (isNaN(userId)) {
      return NextResponse.json(
        { error: '无效的token' },
        { status: 401 }
      );
    }
    
    // 查找用户
    const userIndex = users.findIndex(user => user.id === userId);
    
    if (userIndex === -1) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 404 }
      );
    }
    
    const { nickname, avatar, community } = await request.json();
    
    // 更新用户信息
    users[userIndex] = {
      ...users[userIndex],
      ...(nickname && { nickname }),
      ...(avatar && { avatar }),
      ...(community && { community })
    };
    
    // 返回更新后的用户信息（不包含密码）
    const { password: _, ...userWithoutPassword } = users[userIndex];
    
    return NextResponse.json(
      { 
        success: true, 
        user: userWithoutPassword,
        message: '个人信息更新成功'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('更新用户信息失败:', error);
    return NextResponse.json(
      { error: '更新用户信息失败' },
      { status: 500 }
    );
  }
}