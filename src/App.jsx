import { useState } from 'react';
import Welcome from './components/Welcome.jsx';
import Questionnaire from './components/Questionnaire.jsx';
import Results from './components/Results.jsx';

export default function App() {
  const [phase, setPhase] = useState('welcome');
  const [answers, setAnswers] = useState({});

  function handleAnswer(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function handleRestart() {
    setAnswers({});
    setPhase('welcome');
  }

  if (phase === 'welcome') return <Welcome onStart={() => setPhase('quiz')} />;
  if (phase === 'quiz')
    return (
      <Questionnaire
        answers={answers}
        onAnswer={handleAnswer}
        onComplete={() => setPhase('results')}
      />
    );
  return <Results answers={answers} onRestart={handleRestart} />;
}
