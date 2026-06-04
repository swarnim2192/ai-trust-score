import { dimensions, questions } from '../data/questions.js';

export function computeScore(answers) {
  const maxPerQuestion = 2;
  const totalMax = questions.length * maxPerQuestion;

  let totalScore = 0;
  const dimScores = {};

  dimensions.forEach((dim) => {
    const dimQuestions = questions.filter((q) => q.dimension === dim.id);
    const dimMax = dimQuestions.length * maxPerQuestion;
    let dimTotal = 0;

    dimQuestions.forEach((q) => {
      const val = answers[q.id] ?? 0;
      dimTotal += val;
      totalScore += val;
    });

    dimScores[dim.id] = {
      raw: dimTotal,
      max: dimMax,
      pct: Math.round((dimTotal / dimMax) * 100),
    };
  });

  return {
    overall: {
      raw: totalScore,
      max: totalMax,
      pct: Math.round((totalScore / totalMax) * 100),
    },
    dimensions: dimScores,
  };
}

export function getTier(pct) {
  if (pct >= 80) return { label: 'High Trust', color: '#22c55e', description: 'Your AI system demonstrates strong trustworthiness practices across most dimensions.' };
  if (pct >= 60) return { label: 'Moderate Trust', color: '#eab308', description: 'Your AI system has a solid foundation but has meaningful gaps to address.' };
  if (pct >= 40) return { label: 'Developing', color: '#f97316', description: 'Your AI system has some practices in place but requires significant improvement.' };
  return { label: 'Needs Work', color: '#ef4444', description: 'Your AI system lacks critical trustworthiness safeguards and requires immediate attention.' };
}

export function getRecommendations(answers) {
  return questions
    .filter((q) => (answers[q.id] ?? 0) < 2)
    .map((q) => ({
      ...q,
      score: answers[q.id] ?? 0,
      dim: dimensions.find((d) => d.id === q.dimension),
    }))
    .sort((a, b) => a.score - b.score);
}
