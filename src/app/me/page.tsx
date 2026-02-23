'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const MePage = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'invites' | 'orders' | 'favorites' | 'pets'>('invites');
  const [pets, setPets] = useState<any[]>([]);
  const [selectedPets, setSelectedPets] = useState<number[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);

  // 检查用户是否登录
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);

  // 获取订单数据
  useEffect(() => {
    const fetchOrders = () => {
      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        // 默认订单数据
        const defaultOrders = [
          {
            id: 'ORD123456',
            walkerName: '张师傅',
            serviceDate: new Date().toISOString().split('T')[0],
            serviceTime: '14:00-15:00',
            amount: 30,
            status: '已完成'
          },
          {
            id: 'ORD123457',
            walkerName: '李师傅',
            serviceDate: new Date().toISOString().split('T')[0],
            serviceTime: '16:00-17:00',
            amount: 30,
            status: '进行中'
          }
        ];
        setOrders(defaultOrders);
        localStorage.setItem('orders', JSON.stringify(defaultOrders));
      }
    };

    fetchOrders();
  }, [activeTab]);

  // 获取宠物数据
  useEffect(() => {
    const fetchPets = () => {
      const storedPets = localStorage.getItem('pets');
      if (storedPets) {
        setPets(JSON.parse(storedPets));
      } else {
        // 默认宠物数据
        const defaultPets = [
          {
            id: 1,
            name: '大黄',
            breed: '金毛',
            age: 2,
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square'
          },
          {
            id: 2,
            name: '小泰迪',
            breed: '泰迪',
            age: 1,
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20avatar&image_size=square'
          }
        ];
        setPets(defaultPets);
        localStorage.setItem('pets', JSON.stringify(defaultPets));
      }
    };

    fetchPets();
  }, [activeTab]);

  // 处理头像点击事件
  const handleAvatarClick = () => {
    alert('个人信息：\n- 昵称：我的账户\n- 所在小区：阳光花园\n- 注册时间：2026-01-01\n- 联系方式：138****8888');
  };

  // 处理宠物头像点击事件
  const handlePetAvatarClick = (petId: number, petName: string) => {
    console.log('点击了宠物头像，ID:', petId, '名称:', petName);
    router.push(`/pet/${petId}`);
  };

  // 处理查看详情按钮点击
  const handleViewDetail = (title: string) => {
    alert(`查看${title}的详情`);
  };

  // 处理编辑按钮点击
  const handleEditPet = (petId: number) => {
    router.push(`/pet/${petId}`);
  };

  // 处理添加宠物按钮点击
  const handleAddPet = () => {
    router.push('/pet/new');
  };

  // 处理宠物选择
  const handlePetSelect = (petId: number) => {
    setSelectedPets(prev => {
      if (prev.includes(petId)) {
        return prev.filter(id => id !== petId);
      } else {
        return [...prev, petId];
      }
    });
  };

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedPets.length === 0) {
      alert('请选择要删除的宠物');
      return;
    }
    
    if (confirm(`确定要删除选中的${selectedPets.length}个宠物资料吗？`)) {
      alert(`已删除选中的${selectedPets.length}个宠物资料`);
      setSelectedPets([]);
      setIsEditMode(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 main-content">
      {/* 头部 */}
      <div className="flex flex-col items-center mb-12">
        {isAuthenticated && user && (
          <>
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-foreground/30">
              <Image 
                src={user.avatar} 
                alt={user.nickname} 
                width={96} 
                height={96} 
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                priority
                onClick={handleAvatarClick}
              />
            </div>
            <h2 className="text-2xl font-bold">{user.nickname}</h2>
            <p className="text-sm text-foreground/80">{user.community}</p>
            <div className="mt-3 flex space-x-4">
              <Link 
                href="/me/edit" 
                className="text-primary text-sm font-medium hover:underline"
              >
                编辑资料
              </Link>
              <button 
                className="text-red-500 text-sm font-medium hover:underline"
                onClick={() => {
                  logout();
                  router.push('/auth/login');
                }}
              >
                退出登录
              </button>
            </div>
          </>
        )}
      </div>

      {/* 标签页 */}
      <div className="flex border-b-2 border-foreground/20 mb-8">
        <button 
          onClick={() => setActiveTab('invites')}
          className={`flex-1 py-3 text-center ${activeTab === 'invites' ? 'text-primary border-b-2 border-primary' : 'text-foreground/80'}`}
        >
          我的邀约
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-3 text-center ${activeTab === 'orders' ? 'text-primary border-b-2 border-primary' : 'text-foreground/80'}`}
        >
          我的订单
        </button>
        <button 
          onClick={() => setActiveTab('favorites')}
          className={`flex-1 py-3 text-center ${activeTab === 'favorites' ? 'text-primary border-b-2 border-primary' : 'text-foreground/80'}`}
        >
          我的收藏
        </button>
        <button 
          onClick={() => setActiveTab('pets')}
          className={`flex-1 py-3 text-center ${activeTab === 'pets' ? 'text-primary border-b-2 border-primary' : 'text-foreground/80'}`}
        >
          宠物资料
        </button>
      </div>

      {/* 标签页内容 */}
      <div>
        {activeTab === 'invites' && (
          <div className="space-y-6">
            <div className="card border-2 border-foreground/20 p-6">
              <h3 className="font-bold text-lg mb-3">金毛 - 今天 18:00</h3>
              <p className="text-sm text-foreground/80 mb-3">小区花园</p>
              <div className="flex justify-between items-center">
                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">进行中</span>
                <button 
                  className="text-primary text-sm cursor-pointer hover:underline"
                  onClick={() => handleViewDetail('金毛 - 今天 18:00')}
                >
                  查看详情
                </button>
              </div>
            </div>
            <div className="card border-2 border-foreground/20 p-6">
              <h3 className="font-bold text-lg mb-3">金毛 - 明天 09:00</h3>
              <p className="text-sm text-foreground/80 mb-3">小区广场</p>
              <div className="flex justify-between items-center">
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">已预约</span>
                <button 
                  className="text-primary text-sm cursor-pointer hover:underline"
                  onClick={() => handleViewDetail('金毛 - 明天 09:00')}
                >
                  查看详情
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <div key={order.id || index} className="card border-2 border-foreground/20 p-6">
                  <h3 className="font-bold text-lg mb-3">遛狗服务 - {order.walkerName}</h3>
                  <p className="text-sm text-foreground/80 mb-3">{order.serviceDate} {order.serviceTime}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-xs px-3 py-1 rounded-full ${order.status === '已完成' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {order.status}
                    </span>
                    {order.status === '进行中' ? (
                      <button 
                        className="text-primary text-sm cursor-pointer hover:underline"
                        onClick={() => router.push(`/track/${order.id}`)}
                      >
                        查看跟踪
                      </button>
                    ) : (
                      <span className="text-primary font-bold">¥{order.amount}</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-64">
                <h3 className="text-lg font-medium text-foreground/80 mb-4">暂无订单</h3>
                <button 
                  className="retro-btn py-2 px-6"
                  onClick={() => router.push('/')}
                >
                  去下单
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <div 
              className="card border-2 border-foreground/20 p-6 cursor-pointer hover:bg-foreground/5 transition-colors"
              onClick={() => router.push('/guide?id=1')}
            >
              <h3 className="font-bold text-lg mb-3">狗狗日常饮食指南</h3>
              <p className="text-sm text-foreground/80 mb-3">喂养</p>
              <p className="text-sm text-foreground/60 line-clamp-2">狗狗的日常饮食应包括适量的蛋白质、碳水化合物、脂肪、维生素和矿物质...</p>
            </div>
            <div 
              className="card border-2 border-foreground/20 p-6 cursor-pointer hover:bg-foreground/5 transition-colors"
              onClick={() => router.push('/guide?id=2')}
            >
              <h3 className="font-bold text-lg mb-3">狗狗疫苗接种指南</h3>
              <p className="text-sm text-foreground/80 mb-3">疫苗</p>
              <p className="text-sm text-foreground/60 line-clamp-2">狗狗的核心疫苗包括狂犬病疫苗、犬瘟热疫苗、犬细小病毒疫苗和犬腺病毒疫苗...</p>
            </div>
          </div>
        )}

        {activeTab === 'pets' && (
          <div className="space-y-6">
            {/* 编辑模式切换 */}
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">宠物管理</h3>
              {isEditMode ? (
                <div className="flex space-x-4">
                  <button 
                    className="text-foreground/80 text-sm hover:text-primary"
                    onClick={() => {
                      setIsEditMode(false);
                      setSelectedPets([]);
                    }}
                  >
                    取消
                  </button>
                  <button 
                    className="text-red-500 text-sm hover:text-red-600"
                    onClick={handleBatchDelete}
                    disabled={selectedPets.length === 0}
                  >
                    删除 ({selectedPets.length})
                  </button>
                </div>
              ) : (
                <button 
                  className="text-primary text-sm hover:underline"
                  onClick={() => setIsEditMode(true)}
                >
                  管理
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {pets.map((pet) => (
                <div key={pet.id} className="card border-2 border-foreground/20 flex items-center justify-between p-6">
                  <div className="flex items-center space-x-6">
                    {isEditMode && (
                      <input 
                        type="checkbox" 
                        checked={selectedPets.includes(pet.id)} 
                        onChange={() => handlePetSelect(pet.id)}
                        className="w-5 h-5 rounded border-2 border-foreground/30 text-primary focus:ring-primary"
                      />
                    )}
                    <Link href={`/pet/${pet.id}`} className="block w-16 h-16 rounded-full overflow-hidden border-2 border-foreground/30 hover:opacity-90 transition-opacity">
                      <Image 
                        src={pet.avatar} 
                        alt={pet.name} 
                        width={64} 
                        height={64} 
                        className="w-full h-full object-cover"
                        priority
                      />
                    </Link>
                    <div>
                      <h3 className="font-bold text-lg">{pet.name}</h3>
                      <p className="text-sm text-foreground/80">{pet.breed} - {pet.age}岁</p>
                      <Link href={`/pet/${pet.id}`} className="text-primary text-sm font-medium hover:underline mt-1 inline-block">
                        查看详情
                      </Link>
                    </div>
                  </div>
                  {!isEditMode && (
                    <button 
                      className="text-primary text-sm cursor-pointer hover:underline"
                      onClick={() => handleEditPet(pet.id)}
                    >
                      编辑
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <button 
              className="btn-primary w-full py-3 font-medium"
              onClick={handleAddPet}
              disabled={isEditMode}
            >
              添加宠物
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MePage;