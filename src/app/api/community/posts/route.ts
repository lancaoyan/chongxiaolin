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

export async function GET(request: NextRequest) {
  try {
    const community = request.nextUrl.searchParams.get('community') || '阳光花园';
    const page = parseInt(request.nextUrl.searchParams.get('page') || '1');
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '10');

    // 筛选指定小区的帖子
    let filteredPosts = communityPosts.filter(post => post.community === community);

    // 按创建时间倒序排序
    filteredPosts.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // 分页
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    return NextResponse.json(
      {
        success: true,
        posts: paginatedPosts,
        total: filteredPosts.length,
        page,
        limit
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取社区帖子失败:', error);
    return NextResponse.json(
      { error: '获取社区帖子失败' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, userNickname, userAvatar, community, title, content, image } = await request.json();

    // 验证参数
    if (!userId || !userNickname || !userAvatar || !community || !title || !content) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    // 创建新帖子
    const newPost: CommunityPost = {
      id: communityPosts.length + 1,
      userId,
      userNickname,
      userAvatar,
      community,
      title,
      content,
      image,
      likes: 0,
      comments: 0,
      createdAt: new Date().toISOString(),
      isLiked: false
    };

    communityPosts.unshift(newPost);

    return NextResponse.json(
      {
        success: true,
        post: newPost,
        message: '帖子发布成功'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('发布帖子失败:', error);
    return NextResponse.json(
      { error: '发布帖子失败' },
      { status: 500 }
    );
  }
}