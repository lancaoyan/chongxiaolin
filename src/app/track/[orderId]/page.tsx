'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

interface Order {
  id: string;
  walkerId: number;
  walkerName: string;
  walkerAvatar: string;
  serviceDate: string;
  serviceTime: string;
  serviceLocation: string;
  status: 'pending' | 'in_progress' | 'completed';
  dogName: string;
  dogBreed: string;
  dogAvatar: string;
}

interface Location {
  lat: number;
  lng: number;
  timestamp: string;
}

const TrackPage = () => {
  const params = useParams();
  const router = useRouter();
  const orderId = params.orderId as string;
  
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [routeHistory, setRouteHistory] = useState<Location[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  const [arrivalNotified, setArrivalNotified] = useState(false);

  useEffect(() => {
    // 模拟获取订单数据
    const fetchOrderData = async () => {
      try {
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 模拟数据
        const mockOrder: Order = {
          id: orderId,
          walkerId: 4,
          walkerName: '张师傅',
          walkerAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20male%20dog%20walker%20avatar&image_size=square',
          serviceDate: '2026-02-26',
          serviceTime: '14:00',
          serviceLocation: '阳光花园小区3号楼',
          status: 'in_progress',
          dogName: '大黄',
          dogBreed: '金毛',
          dogAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square'
        };
        
        setOrder(mockOrder);
        
        // 模拟初始位置
        const initialLocation: Location = {
          lat: 39.9042,
          lng: 116.4074,
          timestamp: new Date().toISOString()
        };
        setCurrentLocation(initialLocation);
        setRouteHistory([initialLocation]);
        setIsTracking(true);
      } catch (error) {
        console.error('获取订单信息失败:', error);
        alert('获取订单信息失败，请重试');
        router.push('/me');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrderData();
  }, [orderId, router]);

  // 模拟位置更新
  useEffect(() => {
    if (!isTracking || !currentLocation) return;
    
    const interval = setInterval(() => {
      // 模拟位置变化
      const newLocation: Location = {
        lat: currentLocation.lat + (Math.random() - 0.5) * 0.001,
        lng: currentLocation.lng + (Math.random() - 0.5) * 0.001,
        timestamp: new Date().toISOString()
      };
      
      setCurrentLocation(newLocation);
      setRouteHistory(prev => [...prev, newLocation]);
      
      // 模拟到达提醒
      if (!arrivalNotified && routeHistory.length > 5) {
        setArrivalNotified(true);
        alert('遛狗师已到达服务地点！');
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isTracking, currentLocation, routeHistory.length, arrivalNotified]);

  // 格式化时间
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse mb-4"></div>
          <div className="w-40 h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="w-60 h-4 bg-gray-200 rounded animate-pulse mb-6"></div>
          <div className="w-full max-w-md h-64 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
          <div className="w-full max-w-md space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center h-96">
          <h2 className="text-xl font-bold mb-4">订单信息不存在</h2>
          <button 
            className="retro-btn"
            onClick={() => router.push('/me')}
          >
            返回我的页面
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
          onClick={() => router.push('/me')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">服务跟踪</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 遛狗师和宠物信息 */}
      <div className="retro-card mb-10">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-foreground/30">
            <Image 
              src={order.walkerAvatar} 
              alt={order.walkerName} 
              width={80} 
              height={80} 
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-1">{order.walkerName}</h2>
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-green-600 font-medium">服务进行中</span>
              </div>
              <div className="text-foreground/80">{order.serviceTime}</div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-foreground/30">
                  <Image 
                    src={order.dogAvatar} 
                    alt={order.dogName} 
                    width={32} 
                    height={32} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-medium">{order.dogName} ({order.dogBreed})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 实时位置地图 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">实时位置</h3>
        <div className="relative h-96 bg-yellow-50 rounded-lg overflow-hidden border-2 border-foreground/20 mb-6">
          {/* 模拟地图 */}
          <div className="absolute inset-0 bg-[url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=detailed%20city%20map%20with%20parks%20and%20streets%20for%20pet%20tracking&image_size=landscape_16_9')] bg-cover bg-center opacity-80"></div>
          
          {/* 历史路线 */}
          {routeHistory.length > 1 && (
            <div className="absolute inset-0">
              <svg className="w-full h-full" viewBox="0 0 1000 600">
                <polyline 
                  points={routeHistory.map((loc, index) => {
                    const x = ((loc.lng - 116.4) * 10000) + 500;
                    const y = ((39.9 - loc.lat) * 10000) + 300;
                    return `${x},${y}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  strokeOpacity="0.7"
                />
              </svg>
            </div>
          )}
          
          {/* 当前位置 */}
          {currentLocation && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
          )}
          
          {/* 服务地点 */}
          <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          
          {/* 地图控件 */}
          <div className="absolute top-4 right-4 bg-background/80 rounded-lg p-2 shadow-md border-2 border-foreground/20">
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
        
        {/* 位置信息 */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-foreground/80 mb-2">当前位置</h4>
            <p className="font-medium">
              {currentLocation ? `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}` : '获取中...'}
            </p>
            <p className="text-xs text-foreground/60 mt-1">
              更新时间：{currentLocation ? formatTime(currentLocation.timestamp) : '-'}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground/80 mb-2">服务地点</h4>
            <p className="font-medium">{order.serviceLocation}</p>
            <p className="text-xs text-foreground/60 mt-1">
              服务时间：{order.serviceDate} {order.serviceTime}
            </p>
          </div>
        </div>
      </div>

      {/* 历史路线 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">历史路线</h3>
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-foreground/10">
                  <th className="text-left py-3 px-4 font-medium">时间</th>
                  <th className="text-left py-3 px-4 font-medium">位置</th>
                </tr>
              </thead>
              <tbody>
                {routeHistory.slice(-5).reverse().map((loc, index) => (
                  <tr key={index} className="border-b border-foreground/10">
                    <td className="py-3 px-4">{formatTime(loc.timestamp)}</td>
                    <td className="py-3 px-4">{loc.lat.toFixed(4)}, {loc.lng.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center">
            <button className="retro-btn py-2 px-6">
              查看完整路线
            </button>
          </div>
        </div>
      </div>

      {/* 服务状态 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">服务状态</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
              1
            </div>
            <div>
              <h4 className="font-medium">服务开始</h4>
              <p className="text-sm text-foreground/60">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>
          <div className="w-1 h-10 bg-green-500 mx-auto"></div>
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
              2
            </div>
            <div>
              <h4 className="font-medium">到达服务地点</h4>
              <p className="text-sm text-foreground/60">{arrivalNotified ? new Date().toLocaleTimeString() : '待到达'}</p>
            </div>
          </div>
          <div className="w-1 h-10 bg-gray-300 mx-auto"></div>
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white font-bold">
              3
            </div>
            <div>
              <h4 className="font-medium">服务完成</h4>
              <p className="text-sm text-foreground/60">待完成</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackPage;