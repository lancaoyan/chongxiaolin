'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';

interface CommunityPost {
  id: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  community: string;
  title: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
}

const CommunityPage = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 获取社区帖子
  const fetchPosts = useCallback(async (isRefresh = false) => {
    if (loading) return;

    try {
      setLoading(true);
      setError(null);

      const currentPage = isRefresh ? 1 : page;
      // 总是使用"阳光花园"作为社区名称，确保能够显示所有的模拟帖子
      const community = '阳光花园';

      const response = await fetch(`/api/community/posts?community=${encodeURIComponent(community)}&page=${currentPage}&limit=10`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '获取社区帖子失败');
      }

      const data = await response.json();
      
      if (isRefresh) {
        setPosts(data.posts);
        setPage(1);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }

      setHasMore(data.posts.length === 10);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取社区帖子失败');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loading, page, user]);

  // 初始加载和用户登录状态变化时获取帖子
  useEffect(() => {
    // 确保只在用户加载完成后获取帖子
    console.log('Fetching posts...');
    console.log('User:', user);
    console.log('Is authenticated:', isAuthenticated);
    fetchPosts(true);
  }, [user, isAuthenticated]);

  // 下拉刷新
  const handleRefresh = () => {
    setRefreshing(true);
    fetchPosts(true);
  };

  // 加载更多
  const handleLoadMore = () => {
    if (hasMore && !loading) {
      setPage(prev => prev + 1);
      fetchPosts();
    }
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
      return '刚刚';
    } else if (diffMins < 60) {
      return `${diffMins}分钟前`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  // 处理点赞
  const handleLike = async (postId: number) => {
    console.log('Like button clicked for post:', postId);
    if (!isAuthenticated) {
      console.log('User not authenticated, redirecting to login');
      router.push('/auth/login');
      return;
    }

    try {
      const post = posts.find(p => p.id === postId);
      if (!post) {
        console.log('Post not found:', postId);
        return;
      }

      const action = post.isLiked ? 'unlike' : 'like';
      console.log('Performing action:', action);
      
      const response = await fetch(`/api/community/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action }),
      });

      console.log('Response status:', response.status);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '操作失败');
      }

      const data = await response.json();
      console.log('Updated post:', data.post);
      setPosts(prev => prev.map(p => p.id === postId ? data.post : p));
    } catch (err) {
      console.error('点赞失败:', err);
      alert('点赞失败，请重试');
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
        <h1 className="text-2xl font-bold">社区交流</h1>
        <button 
          className="retro-btn py-2 px-4"
          onClick={() => router.push('/community/create')}
        >
          发布
        </button>
      </div>

      {/* 社区介绍 */}
      <div className="retro-card p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <h2 className="font-bold text-lg">{user?.community || '阳光花园'}社区</h2>
            <p className="text-foreground/60 text-sm">与邻居分享养宠经验，交流宠物话题</p>
          </div>
        </div>
        <p className="text-foreground/80">欢迎来到宠小邻社区！在这里，你可以：</p>
        <ul className="mt-2 space-y-1 text-foreground/60 text-sm">
          <li className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>分享养宠心得和经验</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>交流小区内的宠物相关信息</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>寻求帮助和建议</span>
          </li>
          <li className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>认识更多志同道合的宠物主人</span>
          </li>
        </ul>
      </div>

      {/* 社区帖子 */}
      {error && (
        <div className="retro-card p-6 mb-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
            <button 
              className="text-primary ml-2 hover:underline cursor-pointer"
              onClick={() => fetchPosts(true)}
            >
              重试
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {posts.length === 0 && !loading ? (
          <div className="retro-card p-12 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-foreground/40 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">暂无帖子</h3>
            <p className="text-foreground/60 mb-4">成为第一个发布帖子的人吧！</p>
            <button 
              className="retro-btn py-2 px-6 cursor-pointer"
              onClick={() => router.push('/community/create')}
            >
              发布第一篇帖子
            </button>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="retro-card p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-foreground/30 flex-shrink-0">
                  <Image
                    src={post.userAvatar}
                    alt={post.userNickname}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{post.userNickname}</h4>
                    <span className="text-xs text-foreground/60">{formatDate(post.createdAt)}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-3">{post.title}</h3>
                  <p className="text-foreground/80 mb-4 line-clamp-3">{post.content}</p>
                  {post.image && (
                    <div className="mb-4 rounded-lg overflow-hidden border-2 border-foreground/20">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={600}
                        height={300}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-6">
                      <button 
                        className={`flex items-center space-x-2 ${post.isLiked ? 'text-red-500' : 'text-foreground/60'}`}
                        onClick={() => handleLike(post.id)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={post.isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{post.likes}</span>
                      </button>
                      <button 
                        className="flex items-center space-x-2 text-foreground/60 cursor-pointer hover:text-foreground"
                        onClick={() => {
                          console.log(`Navigating to post ${post.id}`);
                          router.push(`/community/posts/${post.id}`);
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>{post.comments}</span>
                      </button>
                    </div>
                    <button 
                      className="retro-btn py-1 px-4 text-sm cursor-pointer"
                      onClick={() => {
                        console.log(`Navigating to post ${post.id} details`);
                        router.push(`/community/posts/${post.id}`);
                      }}
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {/* 加载更多 */}
        {loading && (
          <div className="retro-card p-6 text-center">
            <div className="animate-pulse">
              <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-4"></div>
              <div className="w-32 h-4 bg-gray-200 rounded mx-auto"></div>
            </div>
          </div>
        )}

        {/* 加载更多按钮 */}
        {hasMore && !loading && posts.length > 0 && (
          <button 
            className="retro-btn w-full py-3 cursor-pointer"
            onClick={handleLoadMore}
          >
            加载更多
          </button>
        )}

        {/* 没有更多数据 */}
        {!hasMore && posts.length > 0 && (
          <div className="text-center text-foreground/60 py-4">
            没有更多帖子了
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPage;