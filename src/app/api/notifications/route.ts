import { NextRequest, NextResponse } from 'next/server';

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

// 模拟数据库
let notifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    type: 'order',
    title: '订单状态更新',
    content: '您的遛狗服务订单已完成',
    isRead: false,
    createdAt: '2026-02-23T14:30:00Z',
    relatedId: 1
  },
  {
    id: 2,
    userId: 1,
    type: 'invite',
    title: '新的遛狗邀请',
    content: '小区居民邀请您一起遛狗',
    isRead: false,
    createdAt: '2026-02-23T10:15:00Z',
    relatedId: 1
  },
  {
    id: 3,
    userId: 1,
    type: 'comment',
    title: '收到新评论',
    content: '有人评论了您的遛狗服务',
    isRead: true,
    createdAt: '2026-02-22T16:45:00Z',
    relatedId: 1
  },
  {
    id: 4,
    userId: 1,
    type: 'system',
    title: '系统通知',
    content: '宠小邻网站已更新，新增了社区功能',
    isRead: true,
    createdAt: '2026-02-21T09:00:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');
    const isRead = request.nextUrl.searchParams.get('isRead');
    
    if (!userId) {
      return NextResponse.json(
        { error: '缺少用户ID参数' },
        { status: 400 }
      );
    }
    
    let filteredNotifications = notifications.filter(
      notification => notification.userId === parseInt(userId)
    );
    
    if (isRead !== undefined) {
      filteredNotifications = filteredNotifications.filter(
        notification => notification.isRead === (isRead === 'true')
      );
    }
    
    // 按创建时间倒序排序
    filteredNotifications.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    return NextResponse.json(
      { 
        success: true, 
        notifications: filteredNotifications
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('获取通知失败:', error);
    return NextResponse.json(
      { error: '获取通知失败' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { notificationId, isRead } = await request.json();
    
    if (!notificationId) {
      return NextResponse.json(
        { error: '缺少通知ID参数' },
        { status: 400 }
      );
    }
    
    const notificationIndex = notifications.findIndex(
      notification => notification.id === notificationId
    );
    
    if (notificationIndex === -1) {
      return NextResponse.json(
        { error: '通知不存在' },
        { status: 404 }
      );
    }
    
    // 更新通知状态
    notifications[notificationIndex].isRead = isRead;
    
    return NextResponse.json(
      { 
        success: true, 
        notification: notifications[notificationIndex],
        message: '通知状态更新成功'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('更新通知状态失败:', error);
    return NextResponse.json(
      { error: '更新通知状态失败' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const notificationId = request.nextUrl.searchParams.get('notificationId');
    
    if (!notificationId) {
      return NextResponse.json(
        { error: '缺少通知ID参数' },
        { status: 400 }
      );
    }
    
    const notificationIndex = notifications.findIndex(
      notification => notification.id === parseInt(notificationId)
    );
    
    if (notificationIndex === -1) {
      return NextResponse.json(
        { error: '通知不存在' },
        { status: 404 }
      );
    }
    
    // 删除通知
    notifications.splice(notificationIndex, 1);
    
    return NextResponse.json(
      { 
        success: true, 
        message: '通知删除成功'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('删除通知失败:', error);
    return NextResponse.json(
      { error: '删除通知失败' },
      { status: 500 }
    );
  }
}