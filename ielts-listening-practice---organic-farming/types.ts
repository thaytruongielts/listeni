export interface QuestionResult {
  isCorrect: boolean;
  userAnswer: string;
}

export type AnswersState = Record<string, string>; // key is question number (e.g. "1"), value is user input

export interface ScoreData {
  correctCount: number;
  totalQuestions: number;
  rawScoreOutOf40: number;
  bandScore: number;
}
