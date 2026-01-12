
export enum ModuleId {
  M1_R5 = 'M1-R5',
  M2_R5 = 'M2-R5',
  M3_R5 = 'M3-R5',
  M4_R5 = 'M4-R5'
}

export enum QuestionType {
  MCQ = 'MCQ',
  MATCHING = 'MATCHING'
}

export interface BilingualText {
  en: string;
  hi: string;
}

export interface MatchingItem {
  id: string; // A, B, C or 1, 2, 3
  text: BilingualText;
}

export interface Question {
  id: string;
  type: QuestionType;
  topic: string;
  content: {
    instruction: BilingualText;
    // Only for MATCHING
    leftSide?: MatchingItem[];
    rightSide?: MatchingItem[];
    // Only for MCQ
    text?: BilingualText;
  };
  options: string[]; // Array of strings (MCQ options or Matching combinations)
  correctAnswerIndex: number;
  explanation: BilingualText;
}

export interface ModuleInfo {
  id: ModuleId;
  title: string;
  fullName: string;
  description: string;
  icon: string;
  color: string;
}

export interface QuizState {
  currentModule: ModuleId | null;
  mode: QuestionType;
  questions: Question[];
  currentIndex: number;
  userAnswers: (number | null)[];
  score: number;
  isFinished: boolean;
  isLoading: boolean;
}
