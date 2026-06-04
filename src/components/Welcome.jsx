import { dimensions } from '../data/questions.js';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)',
  },
  card: {
    background: '#fff',
    borderRadius: 24,
    padding: '56px 48px',
    maxWidth: 680,
    width: '100%',
    boxShadow: '0 10px 40px rgba(79,70,229,0.12)',
    textAlign: 'center',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: '#eef2ff',
    color: '#4f46e5',
    borderRadius: 100,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 24,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 38,
    fontWeight: 800,
    color: '#1e293b',
    lineHeight: 1.15,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    color: '#64748b',
    lineHeight: 1.65,
    marginBottom: 40,
    maxWidth: 500,
    margin: '0 auto 40px',
  },
  dimensionsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    marginBottom: 40,
  },
  dimCard: {
    borderRadius: 12,
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textAlign: 'left',
  },
  dimIcon: {
    fontSize: 20,
    lineHeight: 1,
  },
  dimLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1e293b',
  },
  dimDesc: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 36,
    fontSize: 13,
    color: '#64748b',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  button: {
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    padding: '16px 40px',
    fontSize: 16,
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: 0.2,
    boxShadow: '0 4px 16px rgba(79,70,229,0.35)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  },
};

export default function Welcome({ onStart }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.badge}>
          <span>🤖</span> For AI Researchers
        </div>
        <h1 style={styles.title}>AI Trustworthiness<br />Health Check</h1>
        <p style={styles.subtitle}>
          Assess how trustworthy your AI system is across four critical dimensions.
          Get a health score and targeted recommendations to strengthen your research.
        </p>

        <div style={styles.meta}>
          <div style={styles.metaItem}>
            <span>📋</span> 20 Questions
          </div>
          <div style={styles.metaItem}>
            <span>⏱️</span> ~8 minutes
          </div>
          <div style={styles.metaItem}>
            <span>📊</span> Instant score
          </div>
        </div>

        <div style={styles.dimensionsGrid}>
          {dimensions.map((dim) => (
            <div key={dim.id} style={{ ...styles.dimCard, background: dim.bg }}>
              <span style={styles.dimIcon}>{dim.icon}</span>
              <div>
                <div style={{ ...styles.dimLabel, color: dim.color }}>{dim.label}</div>
                <div style={styles.dimDesc}>{dim.description}</div>
              </div>
            </div>
          ))}
        </div>

        <button
          style={styles.button}
          onClick={onStart}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 24px rgba(79,70,229,0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 16px rgba(79,70,229,0.35)';
          }}
        >
          Begin Assessment →
        </button>
      </div>
    </div>
  );
}
