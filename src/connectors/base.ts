import type { ServiceConversation } from '@/domain/types';

export interface ConnectorSyncResult {
  platform: string;
  shopId: string;
  conversations: ServiceConversation[];
  syncedAt: string;
}

export interface PlatformConnector {
  platform: string;
  syncConversations(shopId: string): Promise<ConnectorSyncResult>;
}
