import { NextRequest, NextResponse } from 'next/server';
import { users, User } from '../../data/mockData';

export async function POST(request: NextRequest) {
  try {
    const { username, password, nickname, community } = await request.json();
    
    // 验证参数
    if (!username || !password || !nickname || !community) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }
    
    // 检查用户名是否已存在
    if (users.some(user => user.username === username)) {
      return NextResponse.json(
        { error: '用户名已存在' },
        { status: 400 }
      );
    }
    
    // 创建新用户
    const newUser: User = {
      id: users.length + 1,
      username,
      password,
      nickname,
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
      community
    };
    
    users.push(newUser);
    
    // 返回用户信息（不包含密码）和token
    const { password: _, ...userWithoutPassword } = newUser;
    
    return NextResponse.json(
      { 
        success: true, 
        user: userWithoutPassword,
        token: `mock-token-${newUser.id}`,
        message: '注册成功'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('注册失败:', error);
    return NextResponse.json(
      { error: '注册失败' },
      { status: 500 }
    );
  }
}