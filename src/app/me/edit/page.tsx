'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';

const EditProfilePage = () => {
  const router = useRouter();
  const { user, isAuthenticated, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    nickname: '',
    community: '',
    avatar: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // 初始化表单数据
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    } else if (user) {
      setFormData({
        nickname: user.nickname,
        community: user.community,
        avatar: user.avatar
      });
    }
  }, [isAuthenticated, user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      setLoading(true);
      await updateUser(formData);
      setSuccess('个人信息更新成功');
      
      // 3秒后跳回我的页面
      setTimeout(() => {
        router.push('/me');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新失败，请重试');
    } finally {
      setLoading(false);
    }
  };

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
        <h1 className="text-2xl font-bold">编辑资料</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {isAuthenticated && user && (
        <div className="w-full max-w-md mx-auto">
          <div className="retro-card p-8">
            {/* 头像上传 */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-foreground/30">
                <Image 
                  src={formData.avatar} 
                  alt={formData.nickname} 
                  width={96} 
                  height={96} 
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <button 
                className="text-primary text-sm font-medium hover:underline"
                onClick={() => alert('头像上传功能开发中')}
              >
                更换头像
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nickname" className="block text-foreground/80 mb-2">
                  昵称
                </label>
                <input
                  type="text"
                  id="nickname"
                  name="nickname"
                  value={formData.nickname}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入昵称"
                  required
                />
              </div>

              <div>
                <label htmlFor="community" className="block text-foreground/80 mb-2">
                  所在小区
                </label>
                <input
                  type="text"
                  id="community"
                  name="community"
                  value={formData.community}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入所在小区"
                  required
                />
              </div>

              <div>
                <label htmlFor="avatar" className="block text-foreground/80 mb-2">
                  头像链接
                </label>
                <input
                  type="text"
                  id="avatar"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入头像图片链接"
                  required
                />
              </div>

              <button
                type="submit"
                className="retro-btn w-full py-3 font-medium"
                disabled={loading}
              >
                {loading ? '保存中...' : '保存修改'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfilePage;