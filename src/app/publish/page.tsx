'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PublishPage = () => {
  const router = useRouter();
  const [publishType, setPublishType] = useState<'free' | 'paid'>('free');
  const [formData, setFormData] = useState({
    nickname: '',
    pet: '',
    time: '',
    location: '',
    price: '',
    hours: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 构建提交数据
      const submitData = {
        user_id: 1, // 这里假设用户ID为1，实际应用中应该从认证系统获取
        nickname: formData.nickname,
        pet: formData.pet,
        time: formData.time,
        location: formData.location,
        type: publishType,
        price: publishType === 'paid' ? parseInt(formData.price) : null,
        hours: formData.hours
      };

      // 发送请求到API
      const response = await fetch('/api/walk-invites', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });

      if (response.ok) {
        // 提交成功后重置表单并跳转到首页
        setFormData({
          nickname: '',
          pet: '',
          time: '',
          location: '',
          price: '',
          hours: ''
        });
        alert('发布成功！');
        router.push('/');
      } else {
        // 提交失败
        alert('发布失败，请重试！');
      }
    } catch (error) {
      console.error('Error submitting data:', error);
      alert('发布失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      <h1 className="text-2xl font-bold mb-8 text-primary">发布</h1>

      {/* 发布类型选择 */}
      <div className="flex space-x-4 mb-8">
        <button
          className={`flex-1 py-3 rounded-full font-medium transition-all duration-300 ${publishType === 'free' ? 'bg-primary text-white shadow-md' : 'bg-secondary text-foreground'}`}
          onClick={() => setPublishType('free')}
        >
          免费遛狗邀约
        </button>
        <button
          className={`flex-1 py-3 rounded-full font-medium transition-all duration-300 ${publishType === 'paid' ? 'bg-primary text-white shadow-md' : 'bg-secondary text-foreground'}`}
          onClick={() => setPublishType('paid')}
        >
          付费遛狗服务
        </button>
      </div>

      {/* 表单 */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 通用字段 */}
        <div>
          <label className="block text-sm font-medium mb-2">昵称</label>
          <input
            type="text"
            name="nickname"
            value={formData.nickname}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="请输入您的昵称"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">宠物</label>
          <input
            type="text"
            name="pet"
            value={formData.pet}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="请输入宠物品种"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">时间</label>
          <input
            type="text"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="例如：今天 18:00"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">地点</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="例如：小区花园"
            required
            disabled={loading}
          />
        </div>

        {/* 付费服务特有字段 */}
        {publishType === 'paid' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">价格（元/次）</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="请输入价格"
                required
                min="0"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">可服务时段</label>
              <input
                type="text"
                name="hours"
                value={formData.hours}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="例如：9:00-18:00"
                required
                disabled={loading}
              />
            </div>
          </>
        )}

        {/* 提交按钮 */}
        <button
          type="submit"
          className="btn-primary w-full py-3 text-center"
          disabled={loading}
        >
          {loading ? '发布中...' : '发布'}
        </button>
      </form>
    </div>
  );
};

export default PublishPage;