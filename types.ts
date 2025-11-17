
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string | null;
}

export interface UserAnswer {
  questionIndex: number;
  answer: string;
}
