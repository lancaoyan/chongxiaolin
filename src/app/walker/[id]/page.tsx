'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import CommentList from '@/components/CommentList';
import CommentForm from '@/components/CommentForm';

interface Review {
  id: number;
  userId: number;
  userName: string;
  userAvatar: string;
  rating: number;
  content: string;
  date: string;
}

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
  reviewList: Review[];
  contact: {
    phone: string;
    wechat: string;
    email: string;
    address: string;
  };
}

const WalkerProfilePage = () => {
  const params = useParams();
  const router = useRouter();
  const walkerId = params.id as string;
  
  const [walker, setWalker] = useState<Walker | null>(null);
  const [loading, setLoading] = useState(true);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    // 模拟获取遛狗师数据
    const fetchWalkerData = async () => {
      try {
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 模拟数据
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
            reviews: 128,
            reviewList: [
              {
                id: 1,
                userId: 1,
                userName: '小明',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20male%20pet%20owner%20avatar&image_size=square',
                rating: 5,
                content: '张师傅非常专业，对狗狗很有耐心，每次遛完狗都把狗狗照顾得很好，强烈推荐！',
                date: '2026-02-20'
              },
              {
                id: 2,
                userId: 2,
                userName: '小红',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20female%20pet%20owner%20avatar&image_size=square',
                rating: 4,
                content: '服务态度很好，狗狗很喜欢他，就是价格稍微有点贵。',
                date: '2026-02-18'
              },
              {
                id: 3,
                userId: 3,
                userName: '小李',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20age%20male%20pet%20owner%20avatar&image_size=square',
                rating: 5,
                content: '非常专业的遛狗师，经验丰富，对狗狗的习性很了解，值得信赖！',
                date: '2026-02-15'
              }
            ],
            contact: {
              phone: '138****8888',
              wechat: 'zhangsifu888',
              email: 'zhangsifu@example.com',
              address: '阳光花园小区A栋101室'
            }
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
            reviews: 89,
            reviewList: [
              {
                id: 1,
                userId: 4,
                userName: '小张',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20male%20pet%20owner%20avatar%202&image_size=square',
                rating: 5,
                content: '李阿姨人很好，对狗狗很有耐心，价格也很实惠，推荐！',
                date: '2026-02-19'
              },
              {
                id: 2,
                userId: 5,
                userName: '小王',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20female%20pet%20owner%20avatar%202&image_size=square',
                rating: 4,
                content: '服务很好，就是有时候时间会稍微晚一点。',
                date: '2026-02-17'
              }
            ],
            contact: {
              phone: '139****9999',
              wechat: 'liyayi666',
              email: 'liyayi@example.com',
              address: '阳光花园小区B栋202室'
            }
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
            reviews: 67,
            reviewList: [
              {
                id: 1,
                userId: 6,
                userName: '小刘',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20male%20pet%20owner%20avatar%203&image_size=square',
                rating: 5,
                content: '王哥很有活力，狗狗每次都玩得很开心，回来累得直睡觉，非常满意！',
                date: '2026-02-16'
              },
              {
                id: 2,
                userId: 7,
                userName: '小陈',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20female%20pet%20owner%20avatar%203&image_size=square',
                rating: 5,
                content: '服务非常好，狗狗很喜欢他，推荐给所有需要遛狗服务的朋友！',
                date: '2026-02-14'
              },
              {
                id: 3,
                userId: 8,
                userName: '老赵',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20age%20male%20pet%20owner%20avatar%202&image_size=square',
                rating: 4,
                content: '小伙子很有热情，对狗狗也很好，就是价格有点高。',
                date: '2026-02-12'
              }
            ],
            contact: {
              phone: '137****7777',
              wechat: 'wangge777',
              email: 'wangge@example.com',
              address: '阳光花园小区C栋303室'
            }
          }
        ];
        
        // 查找对应的遛狗师
        const foundWalker = mockWalkers.find(w => w.id === parseInt(walkerId));
        if (foundWalker) {
          setWalker(foundWalker);
        } else {
          alert('未找到该遛狗师信息');
          router.push('/');
        }
      } catch (error) {
        console.error('获取遛狗师信息失败:', error);
        alert('获取遛狗师信息失败，请重试');
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    
    fetchWalkerData();
  }, [walkerId, router]);

  // 处理立即下单按钮点击
  const handleOrder = () => {
    if (walker) {
      alert(`已成功下单${walker.nickname}的遛狗服务！\n价格：¥${walker.price}/次\n服务时间：${walker.hours}`);
      router.push('/');
    }
  };

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理联系请求提交
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (walker) {
      // 验证表单
      if (!contactForm.name || !contactForm.phone || !contactForm.message) {
        alert('请填写所有必填信息');
        return;
      }
      
      // 模拟提交联系请求
      alert(`已成功发起与${walker.nickname}的联系请求！\n我们会尽快为您安排沟通。`);
      setShowContactModal(false);
      setContactForm({
        name: '',
        phone: '',
        message: ''
      });
      router.push('/');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse mb-4"></div>
          <div className="w-40 h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="w-60 h-4 bg-gray-200 rounded animate-pulse mb-6"></div>
          <div className="w-full max-w-md h-20 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="w-full max-w-md h-40 bg-gray-200 rounded animate-pulse mb-4"></div>
          <div className="w-full max-w-md h-12 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!walker) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center h-96">
          <h2 className="text-xl font-bold mb-4">遛狗师信息不存在</h2>
          <button 
            className="btn-primary"
            onClick={() => router.push('/')}
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      {/* 头部 */}
      <div className="flex justify-between items-center mb-10">
        <button 
          className="flex items-center text-foreground hover:text-primary"
          onClick={() => router.push('/')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">遛狗师详情</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 遛狗师信息 */}
      <div className="retro-card mb-10">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-2 border-foreground/30">
            <Image 
              src={walker.avatar} 
              alt={walker.nickname} 
              width={128} 
              height={128} 
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <h2 className="text-2xl font-bold mb-3">{walker.nickname}</h2>
          <div className="flex items-center mb-6">
            <div className="flex items-center mr-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-medium">{walker.rating}</span>
              <span className="text-foreground/80 text-sm ml-1">({walker.reviews}条评价)</span>
            </div>
            <div className="text-foreground/80">
              经验：{walker.experience}
            </div>
          </div>
          <div className="flex items-center justify-center space-x-8 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">¥{walker.price}</div>
              <div className="text-sm text-foreground/80">/次</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">{walker.hours}</div>
              <div className="text-sm text-foreground/80">服务时间</div>
            </div>
          </div>
        </div>
      </div>

      {/* 服务内容 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">服务内容</h3>
        <div className="grid grid-cols-2 gap-4">
          {walker.services.map((service, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="retro-icon p-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium">{service}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 个人简介 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-4">个人简介</h3>
        <p className="text-foreground/90">{walker.bio}</p>
      </div>

      {/* 工作经验 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-4">工作经验</h3>
        <div className="space-y-4">
          <div className="border-l-2 border-primary pl-4 py-1">
            <h4 className="font-medium">专业遛狗师</h4>
            <p className="text-sm text-foreground/80">{walker.experience}经验 | 阳光花园小区</p>
            <p className="text-sm text-foreground/60 mt-2">熟悉各种犬类的性格和习惯，能够根据不同狗狗的需求提供个性化的遛狗服务，确保狗狗的安全和舒适。</p>
          </div>
          <div className="border-l-2 border-primary pl-4 py-1">
            <h4 className="font-medium">宠物护理师</h4>
            <p className="text-sm text-foreground/80">相关经验 | 宠物医院</p>
            <p className="text-sm text-foreground/60 mt-2">具备基本的宠物护理知识，能够处理简单的宠物健康问题，为狗狗提供全方位的照顾。</p>
          </div>
        </div>
      </div>

      {/* 技能认证 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">技能认证</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">宠物护理证书</h4>
              <p className="text-xs text-foreground/60">专业宠物护理技能认证</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">犬类行为学培训</h4>
              <p className="text-xs text-foreground/60">犬类行为理解与处理</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">急救技能认证</h4>
              <p className="text-xs text-foreground/60">宠物急救与应急处理</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">服务质量认证</h4>
              <p className="text-xs text-foreground/60">优质服务提供者认证</p>
            </div>
          </div>
        </div>
      </div>

      {/* 联系信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">联系信息</h3>
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">电话</h4>
              <p className="text-foreground/80">{walker.contact.phone}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">微信</h4>
              <p className="text-foreground/80">{walker.contact.wechat}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">邮箱</h4>
              <p className="text-foreground/80">{walker.contact.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="retro-icon p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium">地址</h4>
              <p className="text-foreground/80">{walker.contact.address}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-foreground/20">
            <button 
              className="retro-btn w-full py-3 font-medium"
              onClick={() => setShowContactModal(true)}
            >
              联系遛狗师
            </button>
          </div>
        </div>
      </div>

      {/* 导航地图 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">遛狗路线</h3>
        <div className="relative h-64 bg-yellow-50 rounded-lg overflow-hidden mb-6 border-2 border-foreground/20">
          {/* 模拟地图 */}
          <div className="absolute inset-0 bg-[url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=simple%20city%20map%20with%20parks%20and%20streets&image_size=landscape_16_9')] bg-cover bg-center opacity-70"></div>
          
          {/* 模拟路线 */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-blue-500 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 w-24 h-24 border-2 border-blue-500 rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-32 h-32 border-2 border-blue-500 rounded-full"></div>
          
          {/* 模拟遛狗师位置 */}
          <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
          
          {/* 地图控件 */}
          <div className="absolute top-4 right-4 bg-background rounded-lg p-2 shadow-md border border-foreground/20">
            <div className="flex flex-col space-y-2">
              <button className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center hover:bg-yellow-200 transition-colors border border-foreground/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <button className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center hover:bg-yellow-200 transition-colors border border-foreground/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
              </button>
              <button className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center hover:bg-yellow-200 transition-colors border border-foreground/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* 地图信息 */}
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full border border-foreground/30"></div>
              <span className="font-medium">当前位置</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full border border-foreground/30"></div>
              <span className="font-medium">遛狗路线</span>
            </div>
          </div>
          <button className="retro-btn py-1 px-4 text-sm">
            实时追踪
          </button>
        </div>
      </div>

      {/* 评价专区 */}
      <div className="mb-24">
        <CommentList targetId={parseInt(walkerId)} targetType="walker" />
        <div className="mt-6">
          <CommentForm 
            targetId={parseInt(walkerId)} 
            targetType="walker" 
            onCommentSubmit={() => {
              // 评论提交后可以刷新评论列表
              console.log('评论提交成功');
            }} 
          />
        </div>
      </div>

      {/* 立即下单按钮 */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-foreground/20 p-4 z-50 retro-texture">
        <button 
          className="retro-btn w-full py-3 font-medium"
          onClick={handleOrder}
        >
          立即下单
        </button>
      </div>

      {/* 联系对话框 */}
      {showContactModal && walker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-foreground/20">
              <h3 className="text-xl font-bold">联系 {walker.nickname}</h3>
            </div>
            <div className="p-6">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">您的姓名</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={contactForm.name} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">您的电话</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={contactForm.phone} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                    placeholder="请输入您的电话"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">留言</label>
                  <textarea 
                    name="message" 
                    value={contactForm.message} 
                    onChange={handleInputChange} 
                    rows={4} 
                    className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                    placeholder="请输入您的留言"
                    required
                  />
                </div>
                <div className="pt-4 flex space-x-4">
                  <button 
                    type="button" 
                    className="flex-1 py-3 font-medium border-2 border-foreground/30 rounded-lg hover:bg-foreground/10 transition-colors"
                    onClick={() => setShowContactModal(false)}
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-3 font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    提交
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalkerProfilePage;