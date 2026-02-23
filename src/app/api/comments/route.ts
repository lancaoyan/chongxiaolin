import { NextRequest, NextResponse } from 'next/server';

interface Comment {
  id: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  targetId: number;
  targetType: 'walker' | 'guide' | 'post';
  content: string;
  rating: number;
  createdAt: string;
}

// 模拟数据库
let comments: Comment[] = [
  {
    id: 1,
    userId: 1,
    userNickname: '我的账户',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
    targetId: 1,
    targetType: 'walker',
    content: '张师傅非常专业，对狗狗很有耐心，我的金毛很喜欢他！',
    rating: 5,
    createdAt: '2026-02-20T14:30:00Z'
  },
  {
    id: 2,
    userId: 2,
    userNickname: '小区居民',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%202&image_size=square',
    targetId: 1,
    targetType: 'walker',
    content: '服务态度很好，准时到达，遛狗时很负责任。',
    rating: 4,
    createdAt: '2026-02-19T09:15:00Z'
  },
  {
    id: 3,
    userId: 3,
    userNickname: '宠物爱好者',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%203&image_size=square',
    targetId: 2,
    targetType: 'walker',
    content: '李师傅很有经验，知道如何照顾不同性格的狗狗。',
    rating: 5,
    createdAt: '2026-02-18T16:45:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const targetId = request.nextUrl.searchParams.get('targetId');
    const targetType = request.nextUrl.searchParams.get('targetType') as 'walker' | 'guide' | 'post';
    
    if (!targetId || !targetType) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }
    
    const filteredComments = comments.filter(
      comment => comment.targetId === parseInt(targetId) && comment.targetType === targetType
    );
    
    return NextResponse.json(
      { 
        success: true, 
        comments: filteredComments
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取评论失败:', error);
    return NextResponse.json(
      { error: '获取评论失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, userNickname, userAvatar, targetId, targetType, content, rating } = await request.json();
    
    // 验证参数
    if (!userId || !userNickname || !userAvatar || !targetId || !targetType || !content) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }
    
    // 创建新评论
    const newComment: Comment = {
      id: comments.length + 1,
      userId,
      userNickname,
      userAvatar,
      targetId,
      targetType,
      content,
      rating: rating || 5,
      createdAt: new Date().toISOString()
    };
    
    comments.push(newComment);
    
    return NextResponse.json(
      { 
        success: true, 
        comment: newComment,
        message: '评论提交成功'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('提交评论失败:', error);
    return NextResponse.json(
      { error: '提交评论失败' },
      { status: 500 }
    );
  }
}