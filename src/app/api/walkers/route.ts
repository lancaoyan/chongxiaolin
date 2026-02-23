import { NextRequest, NextResponse } from 'next/server';

interface Walker {
  id: number;
  nickname: string;
  avatar: string;
  price: number;
  hours: string;
  experience: string;
  skills: string[];
  rating: number;
  reviews: number;
  description: string;
  community: string;
}

// 模拟数据库
const walkers: Walker[] = [
  {
    id: 1,
    nickname: '张师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20male%20dog%20walker%20avatar&image_size=square',
    price: 30,
    hours: '周一至周日 09:00-20:00',
    experience: '5年',
    skills: ['宠物护理证书', '急救培训', '专业遛狗技能'],
    rating: 4.9,
    reviews: 128,
    description: '专业遛狗师，5年经验，熟悉各种犬类的性格和习惯，能够根据不同狗狗的需求提供个性化的遛狗服务，确保狗狗的安全和舒适。',
    community: '阳光花园'
  },
  {
    id: 2,
    nickname: '李师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20dog%20walker%20avatar&image_size=square',
    price: 35,
    hours: '周一至周五 18:00-21:00，周末 09:00-21:00',
    experience: '3年',
    skills: ['宠物护理证书', '专业遛狗技能'],
    rating: 4.8,
    reviews: 86,
    description: '热爱动物，有3年专业遛狗经验，对待狗狗耐心细致，能够与各种性格的狗狗建立良好的关系。',
    community: '阳光花园'
  },
  {
    id: 3,
    nickname: '王师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20young%20male%20dog%20walker%20avatar&image_size=square',
    price: 25,
    hours: '周一至周日 10:00-19:00',
    experience: '2年',
    skills: ['专业遛狗技能', '急救培训'],
    rating: 4.7,
    reviews: 45,
    description: '年轻有活力，喜欢运动，能够陪伴狗狗进行充分的户外活动，确保狗狗得到足够的锻炼。',
    community: '阳光花园'
  }
];

export async function GET(request: NextRequest) {
  try {
    // 获取查询参数
    const community = request.nextUrl.searchParams.get('community');
    
    // 根据社区筛选遛狗师
    let filteredWalkers = walkers;
    if (community) {
      filteredWalkers = walkers.filter(walker => walker.community === community);
    }
    
    return NextResponse.json(
      { 
        success: true, 
        walkers: filteredWalkers
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取遛狗师列表失败:', error);
    return NextResponse.json(
      { error: '获取遛狗师列表失败' },
      { status: 500 }
    );
  }
}