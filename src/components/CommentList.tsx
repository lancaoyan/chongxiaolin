'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface Comment {
  id: number;
  userId: number;
  userNickname: string;
  userAvatar: string;
  targetId: number;
  targetType: 'walker' | 'guide' | 'post';
  content: string;
  rating: number;
  createdAt: string;
}

interface CommentListProps {
  targetId: number;
  targetType: 'walker' | 'guide' | 'post';
}

const CommentList: React.FC<CommentListProps> = ({ targetId, targetType }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/comments?targetId=${targetId}&targetType=${targetType}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || '获取评论失败');
        }
        
        const data = await response.json();
        setComments(data.comments);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取评论失败');
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [targetId, targetType]);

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

  if (loading) {
    return (
      <div className="retro-card p-6">
        <h3 className="text-lg font-bold mb-4">用户评价</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                <div>
                  <div className="w-24 h-4 bg-gray-200 rounded mb-1"></div>
                  <div className="w-16 h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-200 rounded"></div>
                <div className="w-3/4 h-4 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="retro-card p-6">
        <h3 className="text-lg font-bold mb-4">用户评价</h3>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="retro-card p-6">
      <h3 className="text-lg font-bold mb-4">用户评价</h3>
      
      {comments.length === 0 ? (
        <p className="text-foreground/60">暂无评论，快来发表第一条评论吧！</p>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="border-b border-foreground/10 pb-6 last:border-0 last:pb-0">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-foreground/30">
                  <Image
                    src={comment.userAvatar}
                    alt={comment.userNickname}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium">{comment.userNickname}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${star <= comment.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-foreground/60">{formatDate(comment.createdAt)}</span>
                  </div>
                </div>
              </div>
              <p className="text-foreground/80">{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentList;