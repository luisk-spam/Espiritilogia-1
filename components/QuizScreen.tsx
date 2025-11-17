import React, { useState, useMemo } from 'react';
import { quizData } from '../constants';

interface QuizScreenProps {
  onFinish: (answers: (string | null)[]) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onFinish }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(new Array(quizData.length).fill(null));

  const currentQuestion = useMemo(() => quizData[currentQuestionIndex], [currentQuestionIndex]);

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = option;
    setAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const progressPercentage = ((currentQuestionIndex + 1) / quizData.length) * 100;

  const optionLetter = (index: number) => String.fromCharCode(97 + index);

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-sm text-text-secondary">
          <span>Pregunta {currentQuestionIndex + 1} de {quizData.length}</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>
      
      <div key={currentQuestionIndex} className="animate-fade-in">
        <div className="mb-8">
          <h3 className="text-xl md:text-2xl font-semibold leading-tight">{currentQuestion.question}</h3>
        </div>

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestionIndex] === (currentQuestion.options.length === 2 ? option : optionLetter(index));
              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(currentQuestion.options.length === 2 ? option : optionLetter(index))}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-start space-x-4
                    ${isSelected ? 'bg-primary/20 border-primary' : 'bg-gray-700 border-gray-600 hover:bg-gray-600/50'}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-bold
                    ${isSelected ? 'bg-primary text-white' : 'bg-gray-600 text-text-secondary'}`}>
                    {currentQuestion.options.length === 2 ? (option === "Verdadero" ? "V" : "F") : optionLetter(index).toUpperCase()}
                  </div>
                  <span className="flex-1 text-text-primary">{option}</span>
                </button>
              )
          })}
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={goToPrevious}
          disabled={currentQuestionIndex === 0}
          className="px-6 py-2 bg-gray-600 rounded-lg hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Anterior
        </button>
        {currentQuestionIndex === quizData.length - 1 ? (
          <button
            onClick={() => onFinish(answers)}
            className="px-6 py-2 bg-secondary text-white font-bold rounded-lg hover:bg-emerald-500 transition-colors transform hover:scale-105"
          >
            Finalizar Quiz
          </button>
        ) : (
          <button
            onClick={goToNext}
            className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-indigo-500 transition-colors"
          >
            Siguiente
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;