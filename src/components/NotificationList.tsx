'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface Notification {
  id: number;
  userId: number;
  type: 'order' | 'invite' | 'comment' | 'system';
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  relatedId?: number;
}

const NotificationList: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!isAuthenticated || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(`/api/notifications?userId=${user.id}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || '获取通知失败');
        }
        
        const data = await response.json();
        setNotifications(data.notifications);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取通知失败');
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [isAuthenticated, user]);

  // 标记通知为已读
  const markAsRead = async (notificationId: number) => {
    try {
      const response = await fetch('/api/notifications', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          notificationId,
          isRead: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '更新通知状态失败');
      }

      setNotifications(prev =>
        prev.map(notification =>
          notification.id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (err) {
      console.error('标记通知为已读失败:', err);
    }
  };

  // 删除通知
  const deleteNotification = async (notificationId: number) => {
    try {
      const response = await fetch(`/api/notifications?notificationId=${notificationId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '删除通知失败');
      }

      setNotifications(prev =>
        prev.filter(notification => notification.id !== notificationId)
      );
    } catch (err) {
      console.error('删除通知失败:', err);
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

  // 获取通知图标
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order':
        return '📋';
      case 'invite':
        return '🤝';
      case 'comment':
        return '💬';
      case 'system':
        return '📢';
      default:
        return '📌';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="retro-card p-6">
        <h3 className="text-lg font-bold mb-4">消息通知</h3>
        <div className="flex flex-col items-center justify-center py-8">
          <p className="text-foreground/80 mb-4">请先登录查看通知</p>
          <button
            className="retro-btn py-2 px-4"
            onClick={() => router.push('/auth/login')}
          >
            去登录
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="retro-card p-6">
        <h3 className="text-lg font-bold mb-4">消息通知</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-xl">📌</span>
                </div>
                <div className="flex-1">
                  <div className="w-full h-4 bg-gray-200 rounded mb-1"></div>
                  <div className="w-3/4 h-3 bg-gray-200 rounded mb-1"></div>
                  <div className="w-16 h-3 bg-gray-200 rounded"></div>
                </div>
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
        <h3 className="text-lg font-bold mb-4">消息通知</h3>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="retro-card p-6">
      <h3 className="text-lg font-bold mb-4">消息通知</h3>
      
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8">
          <p className="text-foreground/80">暂无通知</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start space-x-4 p-4 rounded-lg ${notification.isRead ? 'bg-yellow-50' : 'bg-yellow-100 border border-foreground/20'}`}
              onClick={() => !notification.isRead && markAsRead(notification.id)}
            >
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <span className="text-xl">{getNotificationIcon(notification.type)}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium mb-1">{notification.title}</h4>
                <p className="text-sm text-foreground/80 mb-2">{notification.content}</p>
                <div className="flex items-center justify-between text-xs text-foreground/60">
                  <span>{formatDate(notification.createdAt)}</span>
                  <div className="flex space-x-2">
                    {!notification.isRead && (
                      <button
                        className="hover:text-primary"
                        onClick={(e) => {
                          e.stopPropagation();
                          markAsRead(notification.id);
                        }}
                      >
                        标记已读
                      </button>
                    )}
                    <button
                      className="hover:text-red-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationList;