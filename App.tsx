
import React, { useState, useCallback } from 'react';
import { quizData } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

type AppState = 'welcome' | 'quiz' | 'results';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [userName, setUserName] = useState<string>('');
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(new Array(quizData.length).fill(null));

  const handleStartQuiz = useCallback((name: string) => {
    setUserName(name);
    setAppState('quiz');
  }, []);

  const handleFinishQuiz = useCallback((answers: (string | null)[]) => {
    setUserAnswers(answers);
    setAppState('results');
  }, []);

  const handleRestartQuiz = useCallback(() => {
    setUserAnswers(new Array(quizData.length).fill(null));
    setAppState('quiz');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return <QuizScreen onFinish={handleFinishQuiz} />;
      case 'results':
        return <ResultsScreen userAnswers={userAnswers} userName={userName} onRestart={handleRestartQuiz} />;
      case 'welcome':
      default:
        return <WelcomeScreen onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Quiz: Espiritología
          </h1>
          <p className="text-text-secondary mt-2 text-lg">El desarrollo del espíritu humano</p>
        </header>
        <main className="bg-surface rounded-xl shadow-2xl p-6 md:p-8">
          {renderContent()}
        </main>
        <footer className="text-center mt-8 text-text-secondary text-sm">
          <p>Creado para una evaluación interactiva y moderna.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
