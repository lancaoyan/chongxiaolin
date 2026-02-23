import { NextRequest, NextResponse } from 'next/server';

interface Walker {
  id: number;
  nickname: string;
  avatar: string;
  price: number;
  hours: string;
  experience: string;
  bio: string;
  services: string[];
  rating: number;
  reviews: number;
}

interface Guide {
  id: number;
  title: string;
  category: string;
  content: string;
  image: string;
  isFavorite: boolean;
}

// 模拟数据库
const mockWalkers: Walker[] = [
  {
    id: 4,
    nickname: '张师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20male%20dog%20walker%20avatar&image_size=square',
    price: 30,
    hours: '9:00-18:00',
    experience: '5年',
    bio: '专业遛狗师，有5年经验，熟悉各种犬类的性格和习惯，提供专业的遛狗服务。',
    services: ['遛狗', '喂食', '洗澡', '美容'],
    rating: 4.8,
    reviews: 128
  },
  {
    id: 5,
    nickname: '李阿姨',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20dog%20walker%20avatar&image_size=square',
    price: 25,
    hours: '8:00-17:00',
    experience: '3年',
    bio: '喜欢动物，有耐心，对狗狗非常友好，提供贴心的遛狗服务。',
    services: ['遛狗', '喂食', '陪伴'],
    rating: 4.6,
    reviews: 89
  },
  {
    id: 6,
    nickname: '王哥',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20young%20male%20dog%20walker%20avatar&image_size=square',
    price: 35,
    hours: '10:00-19:00',
    experience: '2年',
    bio: '年轻有活力，喜欢运动，能够陪伴狗狗进行更多的户外活动。',
    services: ['遛狗', '训练', '运动陪伴'],
    rating: 4.7,
    reviews: 67
  }
];

const mockGuides: Guide[] = [
  {
    id: 1,
    title: '狗狗日常护理指南',
    category: '护理',
    content: '狗狗的日常护理包括梳理毛发、清洁耳朵、修剪指甲等，定期护理可以保持狗狗的健康和美观。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20grooming%20guide&image_size=landscape_16_9',
    isFavorite: false
  },
  {
    id: 2,
    title: '狗狗训练基础教程',
    category: '训练',
    content: '基础训练包括坐下、握手、趴下等指令，通过 positive reinforcement 方法可以让狗狗更快学会。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20training%20guide&image_size=landscape_16_9',
    isFavorite: false
  },
  {
    id: 3,
    title: '狗狗饮食营养指南',
    category: '饮食',
    content: '狗狗的饮食需要均衡的营养，包括蛋白质、碳水化合物、脂肪、维生素和矿物质等。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20nutrition%20guide&image_size=landscape_16_9',
    isFavorite: false
  },
  {
    id: 4,
    title: '狗狗常见疾病预防',
    category: '健康',
    content: '常见疾病包括皮肤病、寄生虫感染、消化系统疾病等，定期体检和预防可以减少疾病的发生。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20health%20guide&image_size=landscape_16_9',
    isFavorite: false
  },
  {
    id: 5,
    title: '狗狗社交行为指南',
    category: '行为',
    content: '狗狗是社交动物，需要适当的社交训练，包括与其他狗狗和人类的互动。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20socialization%20guide&image_size=landscape_16_9',
    isFavorite: false
  }
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const keyword = searchParams.get('keyword') || '';
    const type = searchParams.get('type') as 'walker' | 'guide' | 'all' || 'all';
    const category = searchParams.get('category') || '';
    const minPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : 0;
    const maxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : 1000;
    const minRating = searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : 0;

    let results: any[] = [];

    // 搜索遛狗师
    if (type === 'walker' || type === 'all') {
      const filteredWalkers = mockWalkers.filter(walker => {
        const matchesKeyword = keyword === '' || 
          walker.nickname.toLowerCase().includes(keyword.toLowerCase()) ||
          walker.bio.toLowerCase().includes(keyword.toLowerCase()) ||
          walker.services.some(service => service.toLowerCase().includes(keyword.toLowerCase()));
        const matchesPrice = walker.price >= minPrice && walker.price <= maxPrice;
        const matchesRating = walker.rating >= minRating;
        return matchesKeyword && matchesPrice && matchesRating;
      });
      results = [...results, ...filteredWalkers.map(walker => ({ ...walker, type: 'walker' }))];
    }

    // 搜索养宠指南
    if (type === 'guide' || type === 'all') {
      const filteredGuides = mockGuides.filter(guide => {
        const matchesKeyword = keyword === '' || 
          guide.title.toLowerCase().includes(keyword.toLowerCase()) ||
          guide.content.toLowerCase().includes(keyword.toLowerCase());
        const matchesCategory = category === '' || guide.category.toLowerCase() === category.toLowerCase();
        return matchesKeyword && matchesCategory;
      });
      results = [...results, ...filteredGuides.map(guide => ({ ...guide, type: 'guide' }))];
    }

    return NextResponse.json(
      {
        success: true,
        results,
        total: results.length
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('搜索失败:', error);
    return NextResponse.json(
      { error: '搜索失败' },
      { status: 500 }
    );
  }
}