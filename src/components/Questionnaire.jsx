import { useState } from 'react';
import { questions, dimensions } from '../data/questions.js';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%)',
  },
  progressBar: {
    height: 4,
    background: '#e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  progressFill: {
    height: '100%',
    background: '#4f46e5',
    transition: 'width 0.3s ease',
    borderRadius: '0 2px 2px 0',
  },
  header: {
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 720,
    margin: '0 auto',
    width: '100%',
  },
  counter: {
    fontSize: 14,
    fontWeight: 600,
    color: '#64748b',
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 24px 40px',
  },
  card: {
    background: '#fff',
    borderRadius: 20,
    padding: '40px',
    maxWidth: 680,
    width: '100%',
    boxShadow: '0 8px 32px rgba(79,70,229,0.1)',
  },
  dimBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    borderRadius: 100,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 24,
    letterSpacing: 0.3,
  },
  question: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1e293b',
    lineHeight: 1.45,
    marginBottom: 28,
    letterSpacing: -0.2,
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 32,
  },
  option: {
    border: '2px solid #e2e8f0',
    borderRadius: 12,
    padding: '14px 18px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    transition: 'all 0.15s ease',
    background: '#fff',
    textAlign: 'left',
    fontSize: 15,
    color: '#374151',
    fontWeight: 500,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: '50%',
    border: '2px solid #cbd5e1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.15s',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn: {
    padding: '12px 24px',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
    border: 'none',
  },
  nextBtn: {
    background: '#4f46e5',
    color: '#fff',
    padding: '13px 28px',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    border: 'none',
    boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
    transition: 'all 0.15s',
    opacity: 1,
  },
  disabledBtn: {
    opacity: 0.4,
    cursor: 'not-allowed',
    boxShadow: 'none',
  },
};

export default function Questionnaire({ answers, onAnswer, onComplete }) {
  const [current, setCurrent] = useState(0);
  const question = questions[current];
  const dim = dimensions.find((d) => d.id === question.dimension);
  const selected = answers[question.id];
  const pct = ((current + 1) / questions.length) * 100;

  function handleSelect(value) {
    onAnswer(question.id, value);
  }

  function handleNext() {
    if (selected === undefined) return;
    if (current === questions.length - 1) {
      onComplete();
    } else {
      setCurrent((c) => c + 1);
    }
  }

  function handleBack() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  return (
    <div style={styles.container}>
      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${pct}%` }} />
      </div>

      <div style={styles.header}>
        <div style={styles.counter}>
          Question {current + 1} of {questions.length}
        </div>
        <div style={{ fontSize: 14, color: '#94a3b8' }}>
          {dim.icon} {dim.label}
        </div>
      </div>

      <div style={styles.main}>
        <div style={styles.card}>
          <div
            style={{
              ...styles.dimBadge,
              background: dim.bg,
              color: dim.color,
            }}
          >
            {dim.icon} {dim.label}
          </div>

          <p style={styles.question}>{question.text}</p>

          <div style={styles.options}>
            {question.options.map((opt) => {
              const isSelected = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  style={{
                    ...styles.option,
                    borderColor: isSelected ? dim.color : '#e2e8f0',
                    background: isSelected ? dim.bg : '#fff',
                    color: isSelected ? dim.color : '#374151',
                  }}
                  onClick={() => handleSelect(opt.value)}
                >
                  <div
                    style={{
                      ...styles.radio,
                      borderColor: isSelected ? dim.color : '#cbd5e1',
                      background: isSelected ? dim.color : 'transparent',
                    }}
                  >
                    {isSelected && (
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                    )}
                  </div>
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div style={styles.footer}>
            <button
              style={{
                ...styles.navBtn,
                background: current === 0 ? 'transparent' : '#f1f5f9',
                color: '#64748b',
                visibility: current === 0 ? 'hidden' : 'visible',
              }}
              onClick={handleBack}
            >
              ← Back
            </button>
            <button
              style={{
                ...styles.nextBtn,
                ...(selected === undefined ? styles.disabledBtn : {}),
              }}
              onClick={handleNext}
              disabled={selected === undefined}
            >
              {current === questions.length - 1 ? 'See Results →' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
