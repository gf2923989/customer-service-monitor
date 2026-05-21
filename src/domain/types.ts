export type Platform = 'douyin_shop' | 'taobao' | 'jd' | 'pinduoduo' | 'xiaohongshu' | 'wechat';

export type MessageRole = 'customer' | 'agent' | 'system';

export interface ServiceMessage {
  id: string;
  conversationId: string;
  platform: Platform;
  shopId: string;
  agentId: string;
  customerId: string;
  role: MessageRole;
  content: string;
  sentAt: string;
}

export interface ServiceConversation {
  id: string;
  platform: Platform;
  shopId: string;
  agentId: string;
  customerId: string;
  startedAt: string;
  endedAt?: string;
  tags: string[];
  messages: ServiceMessage[];
}

export interface ScoreIssue {
  code: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  points: number;
  evidence: string;
}

export interface ConversationScore {
  conversationId: string;
  totalScore: number;
  firstResponseSeconds: number | null;
  averageResponseSeconds: number | null;
  issues: ScoreIssue[];
  summary: string;
  scoredAt: string;
}
