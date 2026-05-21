import { getDashboardData } from '@/lib/dashboard';

function badgeClass(score: number) {
  if (score >= 90) return 'badge good';
  if (score >= 80) return 'badge warn';
  return 'badge bad';
}

export default function HomePage() {
  const data = getDashboardData();

  return (
    <main>
      <div className="header">
        <div>
          <h1>多平台客服监控评分系统</h1>
          <p>抖店等平台客服会话监控、评分、告警与复盘后台 MVP</p>
        </div>
        <span className="badge good">MVP</span>
      </div>

      <section className="grid">
        <div className="card">
          <div className="label">今日会话</div>
          <div className="metric">{data.metrics.totalConversations}</div>
        </div>
        <div className="card">
          <div className="label">平均评分</div>
          <div className="metric">{data.metrics.averageScore}</div>
        </div>
        <div className="card">
          <div className="label">低分会话</div>
          <div className="metric">{data.metrics.riskyConversations}</div>
        </div>
        <div className="card">
          <div className="label">高风险问题</div>
          <div className="metric">{data.metrics.criticalIssues}</div>
        </div>
      </section>

      <section className="card section">
        <h2>会话评分</h2>
        <table>
          <thead>
            <tr>
              <th>平台</th>
              <th>会话</th>
              <th>客服</th>
              <th>评分</th>
              <th>扣分原因</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map(({ conversation, score }) => (
              <tr key={conversation.id}>
                <td>{conversation.platform}</td>
                <td>{conversation.id}</td>
                <td>{conversation.agentId}</td>
                <td><span className={badgeClass(score.totalScore)}>{score.totalScore}</span></td>
                <td>
                  <strong>{score.summary}</strong>
                  {score.issues.map((issue) => (
                    <div className="reason" key={issue.code}>{issue.title}：{issue.evidence}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
