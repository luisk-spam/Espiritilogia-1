import React, { useMemo } from 'react';
import { quizData } from '../constants';
import { CheckCircle, XCircle, RefreshCw, Send, Share } from './Icons';

interface ResultsScreenProps {
  userAnswers: (string | null)[];
  userName: string;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ userAnswers, userName, onRestart }) => {
  const { score, correctAnswers, totalQuestions } = useMemo(() => {
    let correct = 0;
    userAnswers.forEach((answer, index) => {
      const question = quizData[index];
      const correctAnswer = question.options.length === 2 ? question.correctAnswer : question.correctAnswer.toLowerCase();
      if (answer === correctAnswer) {
        correct++;
      }
    });
    return {
      score: (correct / quizData.length) * 100,
      correctAnswers: correct,
      totalQuestions: quizData.length,
    };
  }, [userAnswers]);

  const isShareSupported = typeof navigator.share === 'function';

  const handleShare = async () => {
    if (!isShareSupported) return;

    const shareText = `¡Obtuve un ${score.toFixed(0)}% en el Quiz de Desarrollo Espiritual!`;
    const shareData: ShareData = {
      title: `Resultados del Quiz de ${userName}`,
      text: shareText,
    };
    
    // The development environment might have an invalid URL (e.g., 'about:srcdoc').
    // The Web Share API requires a valid URL. We only add the URL to the
    // share payload if it's a valid http/https URL to prevent errors.
    if (window.location.href.startsWith('http')) {
      shareData.url = window.location.href;
    }

    try {
      await navigator.share(shareData);
    } catch (error) {
      console.error('Error al compartir:', error);
    }
  };

  const optionLetter = (index: number) => String.fromCharCode(97 + index);

  const getOptionText = (questionIndex: number, answerKey: string | null) => {
    if (answerKey === null) return 'No respondida';
    const question = quizData[questionIndex];
    if (question.options.length === 2) { // True/False
        return answerKey;
    }
    const optionIndex = answerKey.charCodeAt(0) - 97;
    return question.options[optionIndex] || 'Respuesta inválida';
  };

  const mailtoLink = useMemo(() => {
    const subject = `Resultados del Quiz de Espiritología para ${userName}`;
    let body = `Resultados para: ${userName}\n`;
    body += `Puntuación: ${correctAnswers} de ${totalQuestions} (${score.toFixed(2)}%)\n\n`;
    body += '--- Respuestas ---\n\n';

    quizData.forEach((q, i) => {
      const userAnswer = userAnswers[i];
      const correctAnswerKey = q.options.length === 2 ? q.correctAnswer : q.correctAnswer.toLowerCase();
      const isCorrect = userAnswer === correctAnswerKey;
      
      body += `Pregunta ${i + 1}: ${q.question}\n`;
      body += `Tu respuesta: ${getOptionText(i, userAnswer)} ${isCorrect ? '(Correcta)' : '(Incorrecta)'}\n`;
      if (!isCorrect) {
        body += `Respuesta correcta: ${getOptionText(i, correctAnswerKey)}\n`;
      }
      body += '\n';
    });

    return `mailto:luisk.spam@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [userName, userAnswers, score, correctAnswers, totalQuestions]);

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-2">Resultados del Quiz</h2>
      <p className="text-xl text-text-secondary mb-6">Hola {userName}, aquí está tu desempeño:</p>
      
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8 text-center w-full max-w-md">
        <p className="text-lg text-text-secondary">Tu puntuación final es:</p>
        <p className="text-6xl font-extrabold my-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{score.toFixed(0)}%</p>
        <p className="text-lg text-text-primary">({correctAnswers} de {totalQuestions} respuestas correctas)</p>
      </div>

      <div className="w-full space-y-4 mb-8">
        <h3 className="text-2xl font-semibold border-b-2 border-gray-700 pb-2 mb-4">Revisión de Respuestas</h3>
        {quizData.map((question, index) => {
          const userAnswer = userAnswers[index];
          const correctAnswer = question.options.length === 2 ? question.correctAnswer : question.correctAnswer.toLowerCase();
          const isCorrect = userAnswer === correctAnswer;
          const userAnswerText = getOptionText(index, userAnswer);
          const correctAnswerText = getOptionText(index, correctAnswer);

          return (
            <div key={index} className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'bg-correct/10 border-correct' : 'bg-incorrect/10 border-incorrect'}`}>
              <p className="font-bold mb-2">{index + 1}. {question.question}</p>
              <div className="flex items-center space-x-2">
                {isCorrect ? <CheckCircle className="text-correct" /> : <XCircle className="text-incorrect" />}
                <p>Tu respuesta: <span className={`font-semibold ${!isCorrect && 'text-incorrect'}`}>{userAnswerText}</span></p>
              </div>
              {!isCorrect && (
                <div className="flex items-center space-x-2 mt-2">
                  <CheckCircle className="text-correct" />
                  <p>Respuesta correcta: <span className="font-semibold text-correct">{correctAnswerText}</span></p>
                </div>
              )}
               {question.explanation && (
                <p className="mt-2 text-sm text-text-secondary italic">Explicación: {question.explanation}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center">
        <button
          onClick={onRestart}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-500 transition-colors duration-300"
        >
          <RefreshCw className="mr-2" />
          Intentar de Nuevo
        </button>
        {isShareSupported && (
           <button
             onClick={handleShare}
             className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-emerald-500 transition-colors duration-300"
           >
             <Share className="mr-2" />
             Compartir
           </button>
        )}
        <a
          href={mailtoLink}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-indigo-500 transition-colors duration-300"
        >
          <Send className="mr-2" />
          Enviar Resultados por Correo
        </a>
      </div>
    </div>
  );
};

export default ResultsScreen;