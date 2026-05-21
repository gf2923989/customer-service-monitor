import type { ServiceConversation } from '@/domain/types';

export const mockConversations: ServiceConversation[] = [
  {
    id: 'conv_douyin_001',
    platform: 'douyin_shop',
    shopId: 'shop_001',
    agentId: 'agent_lili',
    customerId: 'customer_001',
    startedAt: '2026-05-21T09:00:00.000Z',
    tags: ['售前', '尺码咨询'],
    messages: [
      { id: 'm1', conversationId: 'conv_douyin_001', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_lili', customerId: 'customer_001', role: 'customer', content: '这件衣服 165 斤能穿吗？', sentAt: '2026-05-21T09:00:00.000Z' },
      { id: 'm2', conversationId: 'conv_douyin_001', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_lili', customerId: 'customer_001', role: 'agent', content: '您好，可以参考详情页尺码表，建议选 XL。', sentAt: '2026-05-21T09:00:42.000Z' }
    ]
  },
  {
    id: 'conv_douyin_002',
    platform: 'douyin_shop',
    shopId: 'shop_001',
    agentId: 'agent_ming',
    customerId: 'customer_002',
    startedAt: '2026-05-21T10:15:00.000Z',
    tags: ['售后', '退款'],
    messages: [
      { id: 'm3', conversationId: 'conv_douyin_002', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_ming', customerId: 'customer_002', role: 'customer', content: '我要退款，东西有问题。', sentAt: '2026-05-21T10:15:00.000Z' },
      { id: 'm4', conversationId: 'conv_douyin_002', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_ming', customerId: 'customer_002', role: 'agent', content: '等一下。', sentAt: '2026-05-21T10:20:30.000Z' },
      { id: 'm5', conversationId: 'conv_douyin_002', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_ming', customerId: 'customer_002', role: 'customer', content: '怎么还没处理？', sentAt: '2026-05-21T10:25:00.000Z' },
      { id: 'm6', conversationId: 'conv_douyin_002', platform: 'douyin_shop', shopId: 'shop_001', agentId: 'agent_ming', customerId: 'customer_002', role: 'agent', content: '不关我事，你找平台。', sentAt: '2026-05-21T10:30:20.000Z' }
    ]
  }
];
