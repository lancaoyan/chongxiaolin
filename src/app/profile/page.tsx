'use client';

import Image from 'next/image';
import Link from 'next/link';

// 模拟数据
const myInvites = [
  {
    id: 1,
    type: 'free',
    pet: '金毛',
    time: '今天 18:00',
    location: '小区花园',
    status: 'active'
  },
  {
    id: 2,
    type: 'paid',
    pet: '泰迪',
    time: '昨天 09:00',
    location: '小区广场',
    status: 'completed'
  }
];

const myOrders = [
  {
    id: 1,
    walker: '张师傅',
    time: '今天 10:00',
    price: 30,
    status: 'pending'
  },
  {
    id: 2,
    walker: '李阿姨',
    time: '昨天 15:00',
    price: 25,
    status: 'completed'
  }
];

const myFavorites = [
  {
    id: 1,
    title: '狗狗日常饮食指南',
    category: '喂养'
  },
  {
    id: 2,
    title: '猫咪疫苗接种计划',
    category: '疫苗'
  }
];

const myPets = [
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

const ProfilePage = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-8 text-primary">我的</h1>

      {/* 用户信息 */}
      <div className="card mb-8 flex items-center space-x-4">
      <div className="w-16 h-16 rounded-full overflow-hidden">
        <Image 
          src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20pet%20owner%20avatar&image_size=square" 
          alt="用户头像" 
          width={64} 
          height={64} 
          className="w-full h-full object-cover" 
          priority
        />
      </div>
        <div>
          <h2 className="text-lg font-bold">宠主小明</h2>
          <p className="text-sm text-gray-500">小区：阳光花园</p>
        </div>
      </div>

      {/* 功能模块 */}
      <div className="space-y-8">
        {/* 我的邀约 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">我的邀约</h3>
            <Link href="/" className="text-primary text-sm font-medium">
              查看全部
            </Link>
          </div>
          <div className="space-y-4">
            {myInvites.map((invite) => (
              <div key={invite.id} className="card flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{invite.type === 'free' ? '免费遛狗' : '付费遛狗'}</h4>
                  <p className="text-sm text-gray-500">{invite.pet} · {invite.time}</p>
                  <p className="text-xs text-gray-400">{invite.location}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${invite.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'}`}>
                  {invite.status === 'active' ? '进行中' : '已完成'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 我的订单 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">我的订单</h3>
            <Link href="/" className="text-primary text-sm font-medium">
              查看全部
            </Link>
          </div>
          <div className="space-y-4">
            {myOrders.map((order) => (
              <div key={order.id} className="card flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{order.walker}</h4>
                  <p className="text-sm text-gray-500">{order.time}</p>
                  <p className="text-xs text-primary">¥{order.price}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${order.status === 'pending' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'}`}>
                  {order.status === 'pending' ? '待服务' : '已完成'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 我的收藏 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">我的收藏</h3>
            <Link href="/guide" className="text-primary text-sm font-medium">
              查看全部
            </Link>
          </div>
          <div className="space-y-4">
            {myFavorites.map((favorite) => (
              <div key={favorite.id} className="card flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{favorite.title}</h4>
                  <p className="text-sm text-gray-500">{favorite.category}</p>
                </div>
                <span className="text-warning">★</span>
              </div>
            ))}
          </div>
        </div>

        {/* 宠物资料 */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">宠物资料</h3>
            <Link href="/" className="text-primary text-sm font-medium">
              管理
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {myPets.map((pet) => (
              <div key={pet.id} className="card flex flex-col items-center p-4">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-3">
                  <Image src={pet.avatar} alt={pet.name} width={64} height={64} className="w-full h-full object-cover" priority />
                </div>
                <h4 className="font-medium mb-1">{pet.name}</h4>
                <p className="text-sm text-gray-500 mb-1">{pet.breed}</p>
                <p className="text-xs text-gray-400">{pet.age}岁</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;