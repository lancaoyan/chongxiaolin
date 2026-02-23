'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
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

interface PostComment {
  id: number;
  postId: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

const PostDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [comments, setComments] = useState<PostComment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentContent, setCommentContent] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);
  const [commentSuccess, setCommentSuccess] = useState<string | null>(null);

  // 获取帖子详情和评论
  const fetchPostDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/community/posts/${postId}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '获取帖子详情失败');
      }

      const data = await response.json();
      setPost(data.post);
      setComments(data.comments);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取帖子详情失败');
    } finally {
      setLoading(false);
    }
  };

  // 初始加载
  useEffect(() => {
    fetchPostDetail();
  }, [postId]);

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 处理点赞
  const handleLike = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (!post) return;

    try {
      const action = post.isLiked ? 'unlike' : 'like';
      
      const response = await fetch(`/api/community/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '操作失败');
      }

      const data = await response.json();
      setPost(data.post);
    } catch (err) {
      console.error('点赞失败:', err);
    }
  };

  // 提交评论
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (!commentContent.trim()) {
      setCommentError('请输入评论内容');
      return;
    }

    try {
      setSubmittingComment(true);
      setCommentError(null);
      setCommentSuccess(null);

      const response = await fetch(`/api/community/posts/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user?.id,
          userNickname: user?.nickname,
          userAvatar: user?.avatar,
          content: commentContent.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '发布评论失败');
      }

      const data = await response.json();
      setComments(prev => [...prev, data.comment]);
      setCommentContent('');
      setCommentSuccess('评论发布成功');

      // 更新帖子的评论数
      if (post) {
        setPost(prev => prev ? { ...prev, comments: prev.comments + 1 } : null);
      }

      // 3秒后清除成功消息
      setTimeout(() => {
        setCommentSuccess(null);
      }, 3000);
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : '发布评论失败');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 main-content">
        <div className="retro-card p-6">
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="w-3/4 h-6 bg-gray-200 rounded mb-4"></div>
              <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
              <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
              <div className="w-3/4 h-4 bg-gray-200 rounded mb-4"></div>
              <div className="w-full h-40 bg-gray-200 rounded mb-4"></div>
              <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
              <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 main-content">
        <div className="retro-card p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
            <button 
              className="text-primary ml-2 hover:underline"
              onClick={fetchPostDetail}
            >
              重试
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8 main-content">
        <div className="retro-card p-6">
          <div className="flex flex-col items-center justify-center py-12">
            <h3 className="text-xl font-bold mb-4">帖子不存在</h3>
            <button 
              className="retro-btn py-2 px-6"
              onClick={() => router.push('/community')}
            >
              返回社区
            </button>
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
        <h1 className="text-2xl font-bold">帖子详情</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 帖子内容 */}
      <div className="retro-card p-6 mb-6">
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
            <h3 className="font-bold text-lg mb-4">{post.title}</h3>
            <p className="text-foreground/80 mb-6 whitespace-pre-line">{post.content}</p>
            {post.image && (
              <div className="mb-6 rounded-lg overflow-hidden border-2 border-foreground/20">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={800}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            <div className="flex items-center space-x-6">
              <button 
                className={`flex items-center space-x-2 ${post.isLiked ? 'text-red-500' : 'text-foreground/60'}`}
                onClick={handleLike}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={post.isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{post.likes} 赞</span>
              </button>
              <div className="flex items-center space-x-2 text-foreground/60">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{post.comments} 评论</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 评论区 */}
      <div className="retro-card p-6 mb-24">
        <h3 className="text-lg font-bold mb-6">评论 ({comments.length})</h3>

        {/* 评论表单 */}
        <div className="mb-8">
          {commentError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {commentError}
            </div>
          )}

          {commentSuccess && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {commentSuccess}
            </div>
          )}

          <form onSubmit={handleSubmitComment} className="space-y-4">
            <div>
              <label htmlFor="comment" className="block text-foreground/80 mb-2">
                发表评论
              </label>
              <textarea
                id="comment"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="请输入您的评论..."
                required
              />
            </div>
            <button
              type="submit"
              className="retro-btn py-2 px-6"
              disabled={submittingComment}
            >
              {submittingComment ? '发布中...' : '发布评论'}
            </button>
          </form>
        </div>

        {/* 评论列表 */}
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-foreground/60">暂无评论，快来发表第一条评论吧！</p>
          </div>
        ) : (
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b border-foreground/10 pb-6 last:border-0">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-foreground/30 flex-shrink-0">
                    <Image
                      src={comment.userAvatar}
                      alt={comment.userNickname}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-sm">{comment.userNickname}</h4>
                      <span className="text-xs text-foreground/60">{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-foreground/80 text-sm">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostDetailPage;