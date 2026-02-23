'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';

const CreatePostPage = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // 检查用户是否登录
  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);

  // 处理图片上传（模拟）
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 模拟上传，实际项目中应该上传到服务器
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 移除图片
  const handleRemoveImage = () => {
    setImage(null);
  };

  // 提交帖子
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim()) {
      setError('请输入帖子标题');
      return;
    }

    if (!content.trim()) {
      setError('请输入帖子内容');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch('/api/community/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user?.id,
          userNickname: user?.nickname,
          userAvatar: user?.avatar,
          community: user?.community || '阳光花园',
          title: title.trim(),
          content: content.trim(),
          image: image || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '发布帖子失败');
      }

      const data = await response.json();
      setSuccess('帖子发布成功');

      // 3秒后跳转到社区首页
      setTimeout(() => {
        router.push('/community');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发布帖子失败');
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
        <h1 className="text-2xl font-bold">发布帖子</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {isAuthenticated && user && (
        <div className="w-full max-w-2xl mx-auto">
          <div className="retro-card p-8">
            {/* 表单头部 */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-foreground/30">
                <Image
                  src={user.avatar}
                  alt={user.nickname}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-medium">{user.nickname}</h4>
                <p className="text-sm text-foreground/60">{user.community}</p>
              </div>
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
              {/* 标题 */}
              <div>
                <label htmlFor="title" className="block text-foreground/80 mb-2">
                  帖子标题
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入帖子标题..."
                  required
                />
              </div>

              {/* 内容 */}
              <div>
                <label htmlFor="content" className="block text-foreground/80 mb-2">
                  帖子内容
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="分享你的养宠经验、问题或建议..."
                  required
                />
              </div>

              {/* 图片上传 */}
              <div>
                <label className="block text-foreground/80 mb-2">
                  上传图片（可选）
                </label>
                <div className="space-y-4">
                  {image ? (
                    <div className="relative rounded-lg overflow-hidden border-2 border-foreground/20">
                      <img 
                        src={image} 
                        alt="Preview" 
                        className="w-full h-auto max-h-64 object-cover"
                      />
                      <button
                        type="button"
                        className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center"
                        onClick={handleRemoveImage}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-foreground/30 rounded-md p-6 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer text-primary hover:underline"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 text-foreground/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>点击上传图片</span>
                      </label>
                      <p className="text-xs text-foreground/60 mt-2">支持 JPG、PNG 格式，最大 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 提交按钮 */}
              <button
                type="submit"
                className="retro-btn w-full py-3"
                disabled={loading}
              >
                {loading ? '发布中...' : '发布帖子'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePostPage;