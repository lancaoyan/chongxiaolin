'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface PaymentData {
  orderId: string;
  amount: number;
  walkerName: string;
  serviceDate: string;
  serviceTime: string;
  serviceLocation: string;
}

const PaymentContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [paymentData, setPaymentData] = useState<PaymentData>({
    orderId: `ORD${Date.now()}`,
    amount: 30,
    walkerName: '张师傅',
    serviceDate: '2026-02-26',
    serviceTime: '14:00',
    serviceLocation: '阳光花园小区3号楼'
  });
  
  const [paymentMethod, setPaymentMethod] = useState('wechat');
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    // 从URL参数中获取订单信息
    const amount = searchParams.get('amount');
    const walkerName = searchParams.get('walkerName');
    const serviceDate = searchParams.get('serviceDate');
    const serviceTime = searchParams.get('serviceTime');
    const serviceLocation = searchParams.get('serviceLocation');
    
    if (amount && walkerName && serviceDate && serviceTime && serviceLocation) {
      setPaymentData({
        orderId: `ORD${Date.now()}`,
        amount: parseInt(amount),
        walkerName,
        serviceDate,
        serviceTime,
        serviceLocation
      });
    }
  }, [searchParams]);

  // 处理支付方式选择
  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method);
  };

  // 处理支付提交
  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 模拟支付API请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 保存订单到localStorage
      const order = {
        id: paymentData.orderId,
        walkerName: paymentData.walkerName,
        serviceDate: paymentData.serviceDate,
        serviceTime: paymentData.serviceTime,
        serviceLocation: paymentData.serviceLocation,
        amount: paymentData.amount,
        status: '进行中',
        createdAt: new Date().toISOString()
      };
      
      // 获取现有订单
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      // 添加新订单
      existingOrders.unshift(order);
      // 保存回localStorage
      localStorage.setItem('orders', JSON.stringify(existingOrders));
      
      // 显示支付成功
      setPaymentSuccess(true);
      
      // 3秒后跳转到我的订单页面
      setTimeout(() => {
        router.push('/me');
      }, 3000);
    } catch (error) {
      console.error('支付失败:', error);
      alert('支付失败，请重试');
      setLoading(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="retro-card text-center py-12">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-green-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4">支付成功！</h2>
          <p className="text-foreground/80 mb-8">订单号：{paymentData.orderId}</p>
          <p className="text-foreground/60 mb-8">正在跳转到订单页面...</p>
          <div className="w-full max-w-xs mx-auto">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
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
          onClick={() => router.back()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">支付订单</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 订单信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">订单信息</h3>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-foreground/80">订单号</span>
            <span className="font-medium">{paymentData.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/80">遛狗师</span>
            <span className="font-medium">{paymentData.walkerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/80">服务日期</span>
            <span className="font-medium">{paymentData.serviceDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/80">服务时间</span>
            <span className="font-medium">{paymentData.serviceTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/80">服务地点</span>
            <span className="font-medium">{paymentData.serviceLocation}</span>
          </div>
          <div className="border-t-2 border-foreground/10 pt-4 flex justify-between">
            <span className="font-bold">支付金额</span>
            <span className="text-2xl font-bold text-primary">¥{paymentData.amount}</span>
          </div>
        </div>
      </div>

      {/* 支付方式 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">选择支付方式</h3>
        <div className="space-y-4">
          <div 
            className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'wechat' ? 'border-green-500 bg-green-50' : 'border-foreground/30 hover:bg-foreground/5'}`}
            onClick={() => handlePaymentMethodChange('wechat')}
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                微
              </div>
              <span className="font-medium">微信支付</span>
            </div>
            {paymentMethod === 'wechat' && (
              <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
          
          <div 
            className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'alipay' ? 'border-blue-500 bg-blue-50' : 'border-foreground/30 hover:bg-foreground/5'}`}
            onClick={() => handlePaymentMethodChange('alipay')}
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                支
              </div>
              <span className="font-medium">支付宝</span>
            </div>
            {paymentMethod === 'alipay' && (
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
          
          <div 
            className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-purple-500 bg-purple-50' : 'border-foreground/30 hover:bg-foreground/5'}`}
            onClick={() => handlePaymentMethodChange('card')}
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                卡
              </div>
              <span className="font-medium">银行卡支付</span>
            </div>
            {paymentMethod === 'card' && (
              <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 支付按钮 */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-foreground/20 p-4 z-50 retro-texture">
        <form onSubmit={handlePaymentSubmit}>
          <button 
            type="submit" 
            className="retro-btn w-full py-3 font-medium"
            disabled={loading}
          >
            {loading ? '支付中...' : `确认支付 ¥${paymentData.amount}`}
          </button>
        </form>
      </div>
    </div>
  );
};

const PaymentPage = () => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <PaymentContent />
    </Suspense>
  );
};

export default PaymentPage;