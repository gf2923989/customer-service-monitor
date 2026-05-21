import { mockConversations } from '@/data/mock';
import { scoreConversation } from '@/scoring/rules';

export function getDashboardData() {
  const scored = mockConversations.map((conversation) => ({
    conversation,
    score: scoreConversation(conversation)
  }));

  const total = scored.length;
  const averageScore = total ? Math.round(scored.reduce((sum, item) => sum + item.score.totalScore, 0) / total) : 0;
  const risky = scored.filter((item) => item.score.totalScore < 80).length;
  const critical = scored.filter((item) => item.score.issues.some((issue) => issue.severity === 'high')).length;

  return {
    metrics: {
      totalConversations: total,
      averageScore,
      riskyConversations: risky,
      criticalIssues: critical
    },
    rows: scored.sort((a, b) => a.score.totalScore - b.score.totalScore)
  };
}
