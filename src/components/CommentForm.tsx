'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

interface CommentFormProps {
  targetId: number;
  targetType: 'walker' | 'guide' | 'post';
  onCommentSubmit: () => void;
}

const CommentForm: React.FC<CommentFormProps> = ({ targetId, targetType, onCommentSubmit }) => {
  const { user, isAuthenticated } = useAuth();
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!isAuthenticated || !user) {
      setError('请先登录');
      return;
    }

    if (!content.trim()) {
      setError('请输入评论内容');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          userNickname: user.nickname,
          userAvatar: user.avatar,
          targetId,
          targetType,
          content: content.trim(),
          rating,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '评论提交失败');
      }

      setSuccess('评论提交成功');
      setContent('');
      setRating(5);
      onCommentSubmit();

      // 3秒后清除成功消息
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : '评论提交失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="retro-card p-6">
      <h3 className="text-lg font-bold mb-4">发表评论</h3>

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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-foreground/80 mb-2">
            评分
          </label>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`text-2xl ${star <= rating ? 'text-yellow-500' : 'text-gray-300'}`}
                onClick={() => setRating(star)}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="content" className="block text-foreground/80 mb-2">
            评论内容
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="请输入您的评论..."
            required
          />
        </div>

        <button
          type="submit"
          className="retro-btn py-2 px-4"
          disabled={loading}
        >
          {loading ? '提交中...' : '提交评论'}
        </button>
      </form>
    </div>
  );
};

export default CommentForm;