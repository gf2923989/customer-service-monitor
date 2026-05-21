import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: '客服监控评分系统',
  description: '多平台客服会话监控、评分、告警与复盘后台'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
