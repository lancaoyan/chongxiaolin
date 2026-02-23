'use client';

import Image from 'next/image';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface Guide {
  id: number;
  title: string;
  content: string;
  category: string;
  image: string;
}

const GuideContent = () => {
  const searchParams = useSearchParams();
  const [guides, setGuides] = useState<Guide[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 使用静态数据替代API调用，避免数据库编码问题
    const guidesData = [
      {
        id: 1,
        title: '狗狗日常饮食指南',
        content: '狗狗的日常饮食应包括适量的蛋白质、碳水化合物、脂肪、维生素和矿物质。幼犬需要更多的营养，而成犬则需要控制热量摄入。建议选择优质的狗粮，并根据狗狗的年龄、体重和活动量调整喂食量。',
        category: '喂养',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20dog%20food%20bowl%20with%20nutrition&image_size=landscape_4_3'
      },
      {
        id: 2,
        title: '猫咪饮食注意事项',
        content: '猫咪是 obligate carnivores（ obligate carnivores），需要大量的动物蛋白质。它们对牛磺酸有特殊需求，缺乏会导致严重健康问题。建议选择专为猫咪设计的猫粮，并确保提供新鲜的水。',
        category: '喂养',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20food%20nutrition%20guide&image_size=landscape_4_3'
      },
      {
        id: 3,
        title: '狗狗驱虫时间表',
        content: '幼犬应在2周龄开始驱虫，每2周一次，直到12周龄。之后每3个月驱虫一次。成年狗狗每3-6个月驱虫一次，具体取决于生活环境和活动范围。',
        category: '驱虫',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20deworming%20schedule&image_size=landscape_4_3'
      },
      {
        id: 4,
        title: '猫咪驱虫方法',
        content: '猫咪应在6周龄开始驱虫，每2周一次，直到16周龄。之后每3个月驱虫一次。建议使用兽医推荐的驱虫药物，并按照说明正确使用。',
        category: '驱虫',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20deworming%20method&image_size=landscape_4_3'
      },
      {
        id: 5,
        title: '狗狗疫苗接种指南',
        content: '狗狗的核心疫苗包括狂犬病疫苗、犬瘟热疫苗、犬细小病毒疫苗和犬腺病毒疫苗。幼犬应在6-8周龄开始接种，每3-4周一次，直到16周龄。之后每年加强免疫一次。',
        category: '疫苗',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20vaccination%20guide&image_size=landscape_4_3'
      },
      {
        id: 6,
        title: '猫咪疫苗接种计划',
        content: '猫咪的核心疫苗包括狂犬病疫苗、猫瘟热疫苗、猫杯状病毒疫苗和猫鼻气管炎疫苗。幼猫应在8周龄开始接种，每4周一次，直到16周龄。之后每年加强免疫一次。',
        category: '疫苗',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20vaccination%20schedule&image_size=landscape_4_3'
      },
      {
        id: 7,
        title: '狗狗腹泻处理方法',
        content: '狗狗腹泻可能由多种原因引起，如饮食不当、感染、压力等。轻度腹泻可通过禁食12-24小时，然后喂食易消化的食物（如煮熟的鸡肉和米饭）来缓解。如果腹泻严重或持续超过24小时，应立即就医。',
        category: '常见病护理',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20diarrhea%20treatment&image_size=landscape_4_3'
      },
      {
        id: 8,
        title: '猫咪感冒护理',
        content: '猫咪感冒的症状包括打喷嚏、流鼻涕、咳嗽等。应保持猫咪温暖，提供充足的水分，并确保其有足够的休息。如果症状严重或持续超过3天，应咨询兽医。',
        category: '常见病护理',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20cold%20care&image_size=landscape_4_3'
      },
      {
        id: 9,
        title: '狗狗基本指令训练',
        content: '狗狗的基本指令包括坐下、趴下、停留、过来等。训练时应使用正面强化法，如奖励零食和表扬。保持训练 sessions 短而频繁，每次不超过10-15分钟。',
        category: '训练基础',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dog%20basic%20training&image_size=landscape_4_3'
      },
      {
        id: 10,
        title: '猫咪如厕训练',
        content: '猫咪的如厕训练相对简单，只需提供猫砂盆并引导其使用即可。猫砂盆应放在安静、易接近的地方，并定期清理。如果猫咪拒绝使用猫砂盆，可能是因为压力、健康问题或猫砂盆不干净。',
        category: '训练基础',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cat%20litter%20training&image_size=landscape_4_3'
      }
    ];
    
    setGuides(guidesData);
    
    // 提取唯一分类
    const uniqueCategories: string[] = [...new Set(guidesData.map((item) => item.category))];
    setCategories(uniqueCategories);
    
    // 从URL参数中获取分类
    const urlCategory = searchParams.get('category');
    if (urlCategory && uniqueCategories.includes(urlCategory)) {
      setActiveCategory(urlCategory);
    } else if (uniqueCategories.length > 0) {
      setActiveCategory(uniqueCategories[0]);
    }
    
    // 模拟收藏数据
    setFavorites([]);
    
    setLoading(false);
  }, []);

  const toggleFavorite = async (id: number) => {
    try {
      // 这里假设用户ID为1，实际应用中应该从认证系统获取
      const user_id = 1;
      
      if (favorites.includes(id)) {
        // 取消收藏
        await fetch(`/api/favorites?user_id=${user_id}&guide_id=${id}`, {
          method: 'DELETE'
        });
        setFavorites(prev => prev.filter(item => item !== id));
      } else {
        // 添加收藏
        await fetch('/api/favorites', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ user_id, guide_id: id })
        });
        setFavorites(prev => [...prev, id]);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 main-content">
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  const filteredGuides = guides.filter(guide => guide.category === activeCategory);

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      <h1 className="text-2xl font-bold mb-8 text-primary">养宠指南</h1>

      {/* 分类导航 */}
      <div className="flex overflow-x-auto space-x-4 mb-8 pb-2">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${activeCategory === category ? 'bg-primary text-white shadow-md' : 'bg-secondary text-foreground'}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 指南内容 */}
      <div className="space-y-6">
        {filteredGuides.map((guide) => (
          <div key={guide.id} className="card">
            <div className="mb-4">
              <Image src={guide.image} alt={guide.title} width={800} height={400} className="w-full h-48 object-cover rounded-lg mb-4" />
            </div>
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-lg font-bold">{guide.title}</h2>
              <button
                className={`text-2xl transition-all duration-300 ${favorites.includes(guide.id) ? 'text-warning' : 'text-gray-400'}`}
                onClick={() => toggleFavorite(guide.id)}
              >
                {favorites.includes(guide.id) ? '★' : '☆'}
              </button>
            </div>
            <p className="text-gray-600 mb-4">{guide.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const GuidePage = () => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <GuideContent />
    </Suspense>
  );
};

export default GuidePage;