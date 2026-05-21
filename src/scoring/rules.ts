import type { ConversationScore, ServiceConversation, ScoreIssue, ServiceMessage } from '@/domain/types';

const SENSITIVE_WORDS = ['傻', '投诉也没用', '随便你', '不关我事'];
const REQUIRED_AFTER_SALE_WORDS = ['退款', '退货', '售后', '订单', '凭证'];

function secondsBetween(a: string, b: string) {
  return Math.max(0, Math.round((new Date(b).getTime() - new Date(a).getTime()) / 1000));
}

function findResponsePairs(messages: ServiceMessage[]) {
  const pairs: Array<{ customer: ServiceMessage; agent: ServiceMessage }> = [];
  let waitingCustomer: ServiceMessage | null = null;
  for (const message of messages.sort((a, b) => a.sentAt.localeCompare(b.sentAt))) {
    if (message.role === 'customer') waitingCustomer = message;
    if (message.role === 'agent' && waitingCustomer) {
      pairs.push({ customer: waitingCustomer, agent: message });
      waitingCustomer = null;
    }
  }
  return pairs;
}

export function scoreConversation(conversation: ServiceConversation): ConversationScore {
  const issues: ScoreIssue[] = [];
  const pairs = findResponsePairs(conversation.messages);
  const responseSeconds = pairs.map((pair) => secondsBetween(pair.customer.sentAt, pair.agent.sentAt));
  const firstResponseSeconds = responseSeconds[0] ?? null;
  const averageResponseSeconds = responseSeconds.length
    ? Math.round(responseSeconds.reduce((sum, item) => sum + item, 0) / responseSeconds.length)
    : null;

  if (firstResponseSeconds !== null && firstResponseSeconds > 180) {
    issues.push({
      code: 'slow_first_response',
      title: '首响超时',
      severity: 'high',
      points: 20,
      evidence: `首响 ${firstResponseSeconds} 秒，超过 180 秒阈值`
    });
  }

  if (averageResponseSeconds !== null && averageResponseSeconds > 120) {
    issues.push({
      code: 'slow_average_response',
      title: '平均响应慢',
      severity: 'medium',
      points: 10,
      evidence: `平均响应 ${averageResponseSeconds} 秒，超过 120 秒阈值`
    });
  }

  for (const message of conversation.messages.filter((item) => item.role === 'agent')) {
    const word = SENSITIVE_WORDS.find((item) => message.content.includes(item));
    if (word) {
      issues.push({
        code: 'sensitive_word',
        title: '客服话术风险',
        severity: 'high',
        points: 30,
        evidence: `客服消息命中敏感词：${word}`
      });
    }
  }

  const afterSaleLike = conversation.messages.some((item) => REQUIRED_AFTER_SALE_WORDS.some((word) => item.content.includes(word)));
  const agentMentionedOrder = conversation.messages.some((item) => item.role === 'agent' && ['订单', '凭证', '售后'].some((word) => item.content.includes(word)));
  if (afterSaleLike && !agentMentionedOrder) {
    issues.push({
      code: 'missing_after_sale_steps',
      title: '售后步骤不完整',
      severity: 'medium',
      points: 15,
      evidence: '客户提到售后/退款相关诉求，但客服未引导订单、凭证或售后流程'
    });
  }

  const totalScore = Math.max(0, 100 - issues.reduce((sum, item) => sum + item.points, 0));

  return {
    conversationId: conversation.id,
    totalScore,
    firstResponseSeconds,
    averageResponseSeconds,
    issues,
    summary: issues.length ? `发现 ${issues.length} 个服务风险点` : '会话表现正常',
    scoredAt: new Date().toISOString()
  };
}
