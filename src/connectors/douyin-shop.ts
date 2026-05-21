import { mockConversations } from '@/data/mock';
import type { PlatformConnector } from './base';

export const douyinShopConnector: PlatformConnector = {
  platform: 'douyin_shop',
  async syncConversations(shopId) {
    return {
      platform: 'douyin_shop',
      shopId,
      conversations: mockConversations.filter((item) => item.platform === 'douyin_shop' && item.shopId === shopId),
      syncedAt: new Date().toISOString()
    };
  }
};
