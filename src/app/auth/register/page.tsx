'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const RegisterPage = () => {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    nickname: '',
    community: ''
  });
  const [error, setError] = useState<string | null>(null);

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

    try {
      await register(
        formData.username,
        formData.password,
        formData.nickname,
        formData.community
      );
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败，请重试');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-screen main-content">
      <div className="w-full max-w-md">
        <div className="retro-card p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">注册</h1>
            <p className="text-foreground/80">加入宠小邻，享受便捷的遛狗服务</p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-foreground/80 mb-2">
                用户名
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="请输入用户名"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-foreground/80 mb-2">
                密码
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="请输入密码"
                required
              />
            </div>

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

            <button
              type="submit"
              className="retro-btn w-full py-3 font-medium"
              disabled={isLoading}
            >
              {isLoading ? '注册中...' : '注册'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-foreground/80">
              已有账户？
              <a href="/auth/login" className="text-primary font-medium hover:underline ml-1">
                立即登录
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;