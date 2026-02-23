'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface WalkInvite {
  id: number;
  nickname: string;
  pet: string;
  time: string;
  location: string;
  type: string;
  price?: number;
  hours?: string;
  avatar?: string;
}

const HomePage = () => {
  const router = useRouter();
  const [freeWalks, setFreeWalks] = useState<WalkInvite[]>([]);
  const [walkers, setWalkers] = useState<WalkInvite[]>([]);
  const [loading, setLoading] = useState(true);
  const [joinedWalks, setJoinedWalks] = useState<number[]>([]);
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedWalk, setSelectedWalk] = useState<WalkInvite | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    // 使用静态数据替代API调用，避免数据库编码问题
    const free = [
      {
        id: 1,
        nickname: '小明',
        pet: '金毛',
        time: '今天 18:00',
        location: '小区花园',
        type: 'free',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square'
      },
      {
        id: 2,
        nickname: '小红',
        pet: '泰迪',
        time: '明天 09:00',
        location: '小区广场',
        type: 'free',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20avatar&image_size=square'
      },
      {
        id: 3,
        nickname: '小李',
        pet: '柯基',
        time: '后天 16:30',
        location: '小区北门',
        type: 'free',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20corgi%20dog%20avatar&image_size=square'
      }
    ];
    const paid = [
      {
        id: 4,
        nickname: '张师傅',
        pet: '遛狗服务',
        time: '9:00-18:00',
        location: '阳光花园',
        type: 'paid',
        price: 30,
        hours: '9:00-18:00',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20male%20dog%20walker%20avatar&image_size=square'
      },
      {
        id: 5,
        nickname: '李阿姨',
        pet: '遛狗服务',
        time: '8:00-17:00',
        location: '阳光花园',
        type: 'paid',
        price: 25,
        hours: '8:00-17:00',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20dog%20walker%20avatar&image_size=square'
      },
      {
        id: 6,
        nickname: '王哥',
        pet: '遛狗服务',
        time: '10:00-19:00',
        location: '阳光花园',
        type: 'paid',
        price: 35,
        hours: '10:00-19:00',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20young%20male%20dog%20walker%20avatar&image_size=square'
      }
    ];
    setFreeWalks(free);
    setWalkers(paid);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6 main-content">
        <div className="space-y-8">
          {/* 焦点图片加载状态 */}
          <div className="relative overflow-hidden rounded-lg mb-16 border-2 border-foreground/20">
            <div className="w-full h-96 bg-yellow-200 animate-pulse"></div>
          </div>
          {/* 免费遛狗搭子加载状态 */}
          <div className="mb-10">
            <div className="border-b-2 border-foreground/20 pb-2 mb-8">
              <div className="h-8 bg-yellow-200 rounded w-1/4 animate-pulse"></div>
            </div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card border-2 border-foreground/20 animate-pulse">
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 rounded-full bg-yellow-200 border-2 border-foreground/30"></div>
                    <div className="flex-1">
                      <div className="h-6 bg-yellow-200 rounded w-1/4 mb-3"></div>
                      <div className="h-4 bg-yellow-200 rounded w-1/2 mb-2"></div>
                      <div className="h-3 bg-yellow-200 rounded w-1/3"></div>
                    </div>
                    <div className="w-24 h-10 bg-yellow-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* 付费遛狗专区加载状态 */}
          <div className="mb-10">
            <div className="border-b-2 border-foreground/20 pb-2 mb-8">
              <div className="h-8 bg-yellow-200 rounded w-1/4 animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card border-2 border-foreground/20 animate-pulse">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-yellow-200 mb-4 border-2 border-foreground/30"></div>
                    <div className="h-4 bg-yellow-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-yellow-200 rounded w-1/3 mb-3"></div>
                    <div className="h-3 bg-yellow-200 rounded w-2/3 mb-4"></div>
                    <div className="w-full h-10 bg-yellow-200 rounded mb-3"></div>
                    <div className="w-full h-10 bg-yellow-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 处理免费遛狗搭子的"我也去"按钮点击
  const handleJoinWalk = (walk: WalkInvite) => {
    setJoinedWalks(prev => [...prev, walk.id]);
    alert(`已成功报名参加${walk.nickname}的遛狗活动！\n时间：${walk.time}\n地点：${walk.location}`);
  };

  // 处理联系主人按钮点击
  const handleContactOwner = (walk: WalkInvite) => {
    setSelectedWalk(walk);
    setShowContactModal(true);
  };

  // 消息类型定义
  interface Message {
    id: number;
    sender: 'user' | 'owner';
    text: string;
    timestamp: Date;
  }

  // 状态管理
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');

  // 处理联系对话框打开时的初始化
  useEffect(() => {
    if (showContactModal && selectedWalk) {
      // 初始化消息历史
      const initialMessages: Message[] = [
        {
          id: 1,
          sender: 'owner',
          text: `你好！我是${selectedWalk.nickname}，很高兴你对我的遛狗活动感兴趣。`,
          timestamp: new Date()
        },
        {
          id: 2,
          sender: 'owner',
          text: `活动时间：${selectedWalk.time}\n活动地点：${selectedWalk.location}`,
          timestamp: new Date()
        }
      ];
      setMessages(initialMessages);
    }
  }, [showContactModal, selectedWalk]);

  // 处理发送消息
  const handleSendMessage = () => {
    if (inputMessage.trim() && selectedWalk) {
      // 添加用户消息
      const newUserMessage: Message = {
        id: messages.length + 1,
        sender: 'user',
        text: inputMessage.trim(),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, newUserMessage]);
      setInputMessage('');

      // 模拟主人回复
      setTimeout(() => {
        const ownerReply: Message = {
          id: messages.length + 2,
          sender: 'owner',
          text: `好的，我收到了你的消息："${inputMessage.trim()}"。我们到时候见！`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, ownerReply]);
      }, 1000);
    }
  };

  // 处理付费遛狗服务的"立即下单"按钮点击
  const handleOrderWalk = (walker: WalkInvite) => {
    router.push(`/order/${walker.id}`);
  };

  // 处理查看遛狗师个人简历
  const handleViewProfile = (walker: WalkInvite) => {
    router.push(`/walker/${walker.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      {/* 焦点图片区域 */}
      <div className="relative overflow-hidden rounded-lg mb-16 border-2 border-foreground/20">
        <Image 
          src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20dogs%20playing%20in%20park%20with%20colorful%20background&image_size=landscape_16_9" 
          alt="宠小邻" 
          width={1200} 
          height={600} 
          className="w-full h-96 object-cover"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-foreground p-8">
            {/* 小狗卡通图片 */}
            <div className="absolute top-10 left-10 hidden md:block">
              <Image 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20golden%20retriever%20dog%20with%20happy%20expression&image_size=square" 
                alt="小狗" 
                width={150} 
                height={150} 
                className="w-32 h-32 object-contain animate-bounce"
              />
            </div>
            
            {/* 小猫卡通图片 */}
            <div className="absolute top-10 right-10 hidden md:block">
              <Image 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20orange%20cat%20with%20playful%20expression&image_size=square" 
                alt="小猫" 
                width={150} 
                height={150} 
                className="w-32 h-32 object-contain animate-bounce"
              />
            </div>
            
            <h1 className="text-5xl font-bold mb-4">宠小邻</h1>
            <p className="text-xl mb-8">Find your pet's perfect neighbor</p>
            
            {/* 小狗爪印装饰 */}
            <div className="absolute bottom-10 left-1/4 hidden md:block">
              <Image 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20dog%20paw%20print&image_size=square" 
                alt="爪印" 
                width={50} 
                height={50} 
                className="w-12 h-12 object-contain"
              />
            </div>
            
            {/* 小猫爪印装饰 */}
            <div className="absolute bottom-10 right-1/4 hidden md:block">
              <Image 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20cat%20paw%20print&image_size=square" 
                alt="爪印" 
                width={50} 
                height={50} 
                className="w-12 h-12 object-contain"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                className="bg-foreground text-background font-medium py-3 px-8 rounded hover:bg-foreground/90 transition-colors cursor-pointer"
                onClick={() => router.push('/publish')}
              >
                发布邀约
              </button>
              <button 
                className="bg-transparent border-2 border-foreground text-foreground font-medium py-3 px-8 rounded hover:bg-foreground/10 transition-colors cursor-pointer"
                onClick={() => router.push('/guide')}
              >
                养宠指南
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 免费遛狗搭子 */}
      <div className="mb-16">
        <div className="border-b-2 border-foreground/20 pb-2 mb-8">
          <h2 className="text-3xl font-bold">免费遛狗搭子</h2>
        </div>
        
        <div className="space-y-8">
          {freeWalks.map((walk) => (
            <div key={walk.id} className="retro-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-foreground/30 cursor-pointer hover:opacity-90 transition-opacity">
                    <Image 
                      src={walk.avatar || `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20${walk.pet}%20dog%20avatar&image_size=square`} 
                      alt={walk.pet} 
                      width={64} 
                      height={64} 
                      className="w-full h-full object-cover"
                      priority
                      onClick={() => alert(`${walk.nickname}的个人信息：\n- 宠物：${walk.pet}\n- 所在小区：阳光花园\n- 遛狗时间：${walk.time}\n- 遛狗地点：${walk.location}`)}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{walk.nickname}</h3>
                    <p className="text-sm text-foreground/80">{walk.pet} · {walk.time}</p>
                    <p className="text-xs text-foreground/60">{walk.location}</p>
                  </div>
                </div>
                {joinedWalks.includes(walk.id) ? (
                  <div className="flex space-x-3">
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      已参加
                    </span>
                    <button 
                      className="retro-btn py-2 px-6 text-sm"
                      onClick={() => handleContactOwner(walk)}
                    >
                      联系主人
                    </button>
                  </div>
                ) : (
                  <button 
                    className="retro-btn py-2 px-6"
                    onClick={() => handleJoinWalk(walk)}
                  >
                    我也去
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <Link href="/publish" className="inline-block bg-transparent border-2 border-foreground text-foreground font-medium py-3 px-8 rounded hover:bg-foreground/10 transition-colors">
            发布邀约
          </Link>
        </div>
      </div>

      {/* 付费遛狗专区 */}
      <div className="mb-16">
        <div className="border-b-2 border-foreground/20 pb-2 mb-8">
          <h2 className="text-3xl font-bold">付费遛狗专区</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {walkers.map((walker) => (
            <div key={walker.id} className="retro-card">
              <div className="flex flex-col items-center">
                <div 
                className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-foreground/30 cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => handleViewProfile(walker)}
              >
                  <Image 
                    src={walker.avatar || `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20dog%20walker%20avatar&image_size=square`} 
                    alt={walker.nickname} 
                    width={80} 
                    height={80} 
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">{walker.nickname}</h3>
                <p className="font-bold text-xl mb-2">¥{walker.price}/次</p>
                <p className="text-sm text-foreground/80 mb-6">{walker.hours}</p>
                <button 
                  className="bg-background border-2 border-foreground text-foreground font-medium py-2 px-4 rounded hover:bg-foreground/10 transition-colors w-full mb-4"
                  onClick={() => handleViewProfile(walker)}
                >
                  查看简历
                </button>
                <button 
                  className="retro-btn py-2 px-4 w-full"
                  onClick={() => handleOrderWalk(walker)}
                >
                  立即下单
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 养宠指南入口 */}
      <div className="mb-16">
        <div className="border-b-2 border-foreground/20 pb-2 mb-8">
          <h2 className="text-3xl font-bold">养宠指南</h2>
        </div>
        <div className="retro-card">
          <div className="grid grid-cols-3 gap-6 p-8">
            {[
              { title: '喂养', icon: '🍖', category: '喂养' },
              { title: '驱虫', icon: '💊', category: '驱虫' },
              { title: '疫苗', icon: '🩹', category: '疫苗' },
              { title: '护理', icon: '🧴', category: '常见病护理' },
              { title: '训练', icon: '🎯', category: '训练基础' },
              { title: '更多', icon: '📚', category: '' }
            ].map((item, index) => (
              <Link key={index} href={item.category ? `/guide?category=${encodeURIComponent(item.category)}` : '/guide'} className="flex flex-col items-center p-6 rounded-lg hover:bg-foreground/10 transition-colors border border-foreground/20 hover:border-foreground/50">
                <span className="text-3xl mb-4">{item.icon}</span>
                <span className="text-sm font-bold">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="mt-10 text-center">
          <Link href="/guide" className="retro-btn inline-block">
            查看全部指南
          </Link>
        </div>
      </div>

      {/* 页脚 */}
      <footer className="border-t-2 border-foreground/20 pt-8 pb-16">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">宠小邻</h3>
          <p className="text-foreground/80 mb-8">Connecting pets and their neighbors</p>
          <div className="flex justify-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">关于我们</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">服务条款</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">联系我们</a>
          </div>
          <p className="mt-8 text-sm text-foreground/60">© 2026 宠小邻. All rights reserved.</p>
        </div>
      </footer>

      {/* 联系主人对话框 */}
      {showContactModal && selectedWalk && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg shadow-xl max-w-md w-full max-h-[80vh] flex flex-col">
            {/* 对话框头部 */}
            <div className="p-4 border-b border-foreground/20 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-medium text-primary">{selectedWalk.nickname.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-bold">{selectedWalk.nickname}</h3>
                  <p className="text-xs text-foreground/60">遛狗活动：{selectedWalk.time} · {selectedWalk.location}</p>
                </div>
              </div>
              <button 
                className="text-foreground/60 hover:text-foreground"
                onClick={() => setShowContactModal(false)}
              >
                ✕
              </button>
            </div>

            {/* 消息列表 */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[70%] p-3 rounded-lg ${message.sender === 'user' ? 'bg-primary text-white' : 'bg-foreground/10 text-foreground'}`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs mt-1 text-foreground/60">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 输入区域 */}
            <div className="p-4 border-t border-foreground/20">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={inputMessage} 
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 px-4 py-2 border-2 border-foreground/30 rounded-full focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                  placeholder="输入消息..."
                />
                <button 
                  className="p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  onClick={handleSendMessage}
                >
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;