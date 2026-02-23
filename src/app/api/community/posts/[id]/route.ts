import { NextRequest, NextResponse } from 'next/server';

interface CommunityPost {
  id: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  community: string;
  title: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
}

interface PostComment {
  id: number;
  postId: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

// 模拟数据库
let communityPosts: CommunityPost[] = [
  {
    id: 1,
    userId: 1,
    userNickname: '我的账户',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
    community: '阳光花园',
    title: '小区里有哪些适合遛狗的地方？',
    content: '刚搬到阳光花园，想问问小区里有哪些适合遛狗的地方，最好是有草坪的地方，狗狗可以跑一跑。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20park%20with%20grass%20and%20trees&image_size=landscape_16_9',
    likes: 12,
    comments: 5,
    createdAt: '2026-02-23T10:00:00Z',
    isLiked: false
  },
  {
    id: 2,
    userId: 2,
    userNickname: '小区居民',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%202&image_size=square',
    community: '阳光花园',
    title: '推荐一个靠谱的宠物医院',
    content: '最近发现小区附近开了一家新的宠物医院，医生很专业，设备也很齐全，推荐给大家！',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20pet%20hospital%20interior&image_size=landscape_16_9',
    likes: 18,
    comments: 8,
    createdAt: '2026-02-22T14:30:00Z',
    isLiked: true
  },
  {
    id: 3,
    userId: 3,
    userNickname: '宠物爱好者',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%203&image_size=square',
    community: '阳光花园',
    title: '狗狗训练小技巧分享',
    content: '分享几个狗狗训练的小技巧，希望对大家有帮助：\n1. 训练时要保持耐心\n2. 使用 positive reinforcement\n3. 每天坚持短时间训练\n4.  consistency is key',
    likes: 25,
    comments: 12,
    createdAt: '2026-02-21T09:15:00Z',
    isLiked: false
  }
];

let postComments: PostComment[] = [
  {
    id: 1,
    postId: 1,
    userId: 2,
    userNickname: '小区居民',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%202&image_size=square',
    content: '小区南门有个小公园，有草坪，很多人在那里遛狗。',
    createdAt: '2026-02-23T10:30:00Z'
  },
  {
    id: 2,
    postId: 1,
    userId: 3,
    userNickname: '宠物爱好者',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar%203&image_size=square',
    content: '北门也有一个，人相对少一些。',
    createdAt: '2026-02-23T11:00:00Z'
  },
  {
    id: 3,
    postId: 2,
    userId: 1,
    userNickname: '我的账户',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square',
    content: '请问具体位置在哪里？',
    createdAt: '2026-02-22T15:00:00Z'
  }
];

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const postId = parseInt((await params).id);

    // 查找帖子
    const post = communityPosts.find(p => p.id === postId);
    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    // 获取帖子的评论
    const comments = postComments.filter(c => c.postId === postId);
    comments.sort((a, b) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    return NextResponse.json(
      {
        success: true,
        post,
        comments
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取帖子详情失败:', error);
    return NextResponse.json(
      { error: '获取帖子详情失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const postId = parseInt((await params).id);
    const { userId, userNickname, userAvatar, content } = await request.json();

    // 验证参数
    if (!userId || !userNickname || !userAvatar || !content) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    // 检查帖子是否存在
    const post = communityPosts.find(p => p.id === postId);
    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    // 创建新评论
    const newComment: PostComment = {
      id: postComments.length + 1,
      postId,
      userId,
      userNickname,
      userAvatar,
      content,
      createdAt: new Date().toISOString()
    };

    postComments.push(newComment);

    // 更新帖子的评论数
    post.comments += 1;

    return NextResponse.json(
      {
        success: true,
        comment: newComment,
        message: '评论发布成功'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('发布评论失败:', error);
    return NextResponse.json(
      { error: '发布评论失败' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const postId = parseInt((await params).id);
    const { action } = await request.json();

    // 检查帖子是否存在
    const post = communityPosts.find(p => p.id === postId);
    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    // 处理点赞/取消点赞
    if (action === 'like' || action === 'unlike') {
      post.isLiked = action === 'like';
      post.likes += action === 'like' ? 1 : -1;

      return NextResponse.json(
        {
          success: true,
          post,
          message: action === 'like' ? '点赞成功' : '取消点赞成功'
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: '无效的操作' },
      { status: 400 }
    );
  } catch (error) {
    console.error('操作失败:', error);
    return NextResponse.json(
      { error: '操作失败' },
      { status: 500 }
    );
  }
}