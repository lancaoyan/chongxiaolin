import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import { AuthProvider } from '@/context/AuthContext';

const title = '宠小邻 - 小区宠物互助平台';
const description = '为小区宠物主人提供遛狗搭子、付费遛狗服务和养宠指南的社区平台';

export const metadata: Metadata = {
  title,
  description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="relative">
        <AuthProvider>
          <Navbar />
          <div className="min-h-screen relative z-10">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}