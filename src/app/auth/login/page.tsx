'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const LoginPage = () => {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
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
      await login(formData.username, formData.password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败，请重试');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-screen main-content">
      <div className="w-full max-w-md">
        <div className="retro-card p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">登录</h1>
            <p className="text-foreground/80">欢迎回到宠小邻</p>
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

            <button
              type="submit"
              className="retro-btn w-full py-3 font-medium"
              disabled={isLoading}
            >
              {isLoading ? '登录中...' : '登录'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-foreground/80">
              还没有账户？
              <a href="/auth/register" className="text-primary font-medium hover:underline ml-1">
                立即注册
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;