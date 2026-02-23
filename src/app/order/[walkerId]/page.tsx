'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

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

const OrderPage = () => {
  const params = useParams();
  const router = useRouter();
  const walkerId = params.walkerId as string;
  
  const [walker, setWalker] = useState<Walker | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // 订单表单
  const [orderForm, setOrderForm] = useState({
    date: '',
    time: '',
    location: '',
    duration: '30', // 默认30分钟
    notes: ''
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

  // 处理输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理提交订单
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    if (!orderForm.date || !orderForm.time || !orderForm.location) {
      alert('请填写所有必填字段');
      return;
    }
    
    setSubmitting(true);
    
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 跳转到支付页面
      const queryParams = new URLSearchParams({
        amount: walker?.price.toString() || '0',
        walkerName: walker?.nickname || '',
        serviceDate: orderForm.date,
        serviceTime: orderForm.time,
        serviceLocation: orderForm.location
      });
      
      router.push(`/payment?${queryParams.toString()}`);
    } catch (error) {
      console.error('提交订单失败:', error);
      alert('提交订单失败，请重试');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse mb-4"></div>
          <div className="w-40 h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="w-60 h-4 bg-gray-200 rounded animate-pulse mb-6"></div>
          <div className="w-full max-w-md space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!walker) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center h-96">
          <h2 className="text-xl font-bold mb-4">遛狗师信息不存在</h2>
          <button 
            className="retro-btn"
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
          onClick={() => router.push(`/walker/${walkerId}`)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">预约服务</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 遛狗师信息 */}
      <div className="retro-card mb-10">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-foreground/30">
            <Image 
              src={walker.avatar} 
              alt={walker.nickname} 
              width={80} 
              height={80} 
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-1">{walker.nickname}</h2>
            <div className="flex items-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-medium">{walker.rating}</span>
              <span className="text-foreground/80 text-sm ml-1">({walker.reviews}条评价)</span>
              <span className="text-foreground/80 text-sm ml-4">经验：{walker.experience}</span>
            </div>
            <div className="flex items-center">
              <div className="text-xl font-bold text-primary mr-4">¥{walker.price}</div>
              <div className="text-foreground/80">服务时间：{walker.hours}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 订单表单 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">订单信息</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">服务日期 *</label>
              <input 
                type="date" 
                name="date" 
                value={orderForm.date} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">服务时间 *</label>
              <input 
                type="time" 
                name="time" 
                value={orderForm.time} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">服务地点 *</label>
            <input 
              type="text" 
              name="location" 
              value={orderForm.location} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入详细地址，如：阳光花园小区3号楼"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">服务时长</label>
            <select 
              name="duration" 
              value={orderForm.duration} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
            >
              <option value="30">30分钟</option>
              <option value="45">45分钟</option>
              <option value="60">60分钟</option>
              <option value="90">90分钟</option>
              <option value="120">120分钟</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">备注信息</label>
            <textarea 
              name="notes" 
              value={orderForm.notes} 
              onChange={handleInputChange} 
              rows={4} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入备注信息，如：宠物的特殊需求、注意事项等"
            />
          </div>
          
          <button 
            type="submit" 
            className="retro-btn w-full py-3 font-medium"
            disabled={submitting}
          >
            {submitting ? '提交中...' : '提交订单'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderPage;