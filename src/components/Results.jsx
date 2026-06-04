import { computeScore, getTier, getRecommendations } from '../utils/scoring.js';
import { dimensions } from '../data/questions.js';
import ScoreGauge from './ScoreGauge.jsx';

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)',
    padding: '40px 24px',
  },
  inner: {
    maxWidth: 760,
    margin: '0 auto',
  },
  heroCard: {
    background: '#fff',
    borderRadius: 24,
    padding: '48px 40px',
    boxShadow: '0 8px 32px rgba(79,70,229,0.1)',
    textAlign: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 14,
    fontWeight: 700,
    color: '#94a3b8',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  tierBadge: {
    display: 'inline-block',
    borderRadius: 100,
    padding: '8px 20px',
    fontSize: 16,
    fontWeight: 800,
    color: '#fff',
    marginTop: 16,
    marginBottom: 8,
  },
  tierDesc: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 1.6,
    maxWidth: 480,
    margin: '0 auto 8px',
  },
  rawScore: {
    fontSize: 13,
    color: '#94a3b8',
  },
  dimGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
    marginBottom: 24,
  },
  dimCard: {
    background: '#fff',
    borderRadius: 16,
    padding: '24px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
  },
  dimHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dimLabel: {
    fontSize: 13,
    fontWeight: 700,
  },
  dimPct: {
    fontSize: 20,
    fontWeight: 800,
  },
  barTrack: {
    height: 8,
    borderRadius: 100,
    background: '#f1f5f9',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 100,
    transition: 'width 1s ease',
  },
  recCard: {
    background: '#fff',
    borderRadius: 20,
    padding: '32px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
    marginBottom: 24,
  },
  recTitle: {
    fontSize: 20,
    fontWeight: 800,
    color: '#1e293b',
    marginBottom: 6,
  },
  recSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 24,
  },
  recItem: {
    borderRadius: 12,
    padding: '18px 20px',
    marginBottom: 12,
    border: '1px solid #f1f5f9',
  },
  recItemHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  recQuestion: {
    fontSize: 14,
    fontWeight: 600,
    color: '#1e293b',
    marginBottom: 6,
    lineHeight: 1.45,
  },
  recImprovement: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 1.6,
  },
  footer: {
    textAlign: 'center',
    paddingBottom: 40,
  },
  restartBtn: {
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    padding: '14px 32px',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(79,70,229,0.3)',
    transition: 'all 0.15s',
  },
  scorePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    borderRadius: 100,
    padding: '3px 10px',
    fontSize: 11,
    fontWeight: 700,
    color: '#fff',
  },
};

const scoreColor = (score) => {
  if (score === 2) return '#22c55e';
  if (score === 1) return '#f59e0b';
  return '#ef4444';
};

const scoreLabel = (score) => {
  if (score === 2) return null;
  if (score === 1) return 'Partial';
  return 'Missing';
};

export default function Results({ answers, onRestart }) {
  const { overall, dimensions: dimScores } = computeScore(answers);
  const tier = getTier(overall.pct);
  const recommendations = getRecommendations(answers);

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.heroCard}>
          <div style={styles.title}>Your AI Trustworthiness Score</div>
          <ScoreGauge pct={overall.pct} color={tier.color} size={180} />
          <div
            style={{
              ...styles.tierBadge,
              background: tier.color,
            }}
          >
            {tier.label}
          </div>
          <p style={styles.tierDesc}>{tier.description}</p>
          <div style={styles.rawScore}>
            {overall.raw} / {overall.max} points
          </div>
        </div>

        <div style={styles.dimGrid}>
          {dimensions.map((dim) => {
            const s = dimScores[dim.id];
            return (
              <div key={dim.id} style={styles.dimCard}>
                <div style={styles.dimHeader}>
                  <span style={{ ...styles.dimLabel, color: dim.color }}>
                    {dim.icon} {dim.label}
                  </span>
                  <span style={{ ...styles.dimPct, color: dim.color }}>{s.pct}%</span>
                </div>
                <div style={styles.barTrack}>
                  <div
                    style={{
                      ...styles.barFill,
                      width: `${s.pct}%`,
                      background: dim.color,
                    }}
                  />
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 6 }}>
                  {s.raw} / {s.max} pts
                </div>
              </div>
            );
          })}
        </div>

        {recommendations.length > 0 && (
          <div style={styles.recCard}>
            <div style={styles.recTitle}>Improvement Recommendations</div>
            <div style={styles.recSubtitle}>
              {recommendations.length} area{recommendations.length !== 1 ? 's' : ''} to strengthen —
              prioritized by impact
            </div>
            {recommendations.map((rec) => (
              <div key={rec.id} style={{ ...styles.recItem, borderColor: `${rec.dim.color}22` }}>
                <div style={styles.recItemHeader}>
                  <span
                    style={{
                      ...styles.scorePill,
                      background: scoreColor(rec.score),
                    }}
                  >
                    {scoreLabel(rec.score)}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: rec.dim.color,
                    }}
                  >
                    {rec.dim.icon} {rec.dim.label}
                  </span>
                </div>
                <div style={styles.recQuestion}>{rec.text}</div>
                <div style={styles.recImprovement}>💡 {rec.improvement}</div>
              </div>
            ))}
          </div>
        )}

        {recommendations.length === 0 && (
          <div
            style={{
              ...styles.recCard,
              textAlign: 'center',
              background: '#f0fdf4',
              border: '2px solid #22c55e',
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#16a34a', marginBottom: 8 }}>
              Excellent work!
            </div>
            <div style={{ color: '#64748b' }}>
              Your AI system demonstrates top-tier trustworthiness practices across all dimensions.
            </div>
          </div>
        )}

        <div style={styles.footer}>
          <button
            style={styles.restartBtn}
            onClick={onRestart}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
            }}
          >
            ↩ Retake Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
