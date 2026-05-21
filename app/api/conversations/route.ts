import { NextResponse } from 'next/server';
import { mockConversations } from '@/data/mock';
import { scoreConversation } from '@/scoring/rules';

export async function GET() {
  return NextResponse.json({
    data: mockConversations.map((conversation) => ({
      conversation,
      score: scoreConversation(conversation)
    }))
  });
}
