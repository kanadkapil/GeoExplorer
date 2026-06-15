export interface Country {
  name: {
    common: string;
    official: string;
  };
  cca2: string; // 2-letter country code
  cca3: string; // 3-letter country code
  capital?: string[];
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  population: number;
  area: number;
  timezones?: string[];
  flags: {
    png: string;
    svg: string;
  };
  latlng: [number, number];
  borders?: string[];
  flag?: string;
  tld?: string[];
  callingCodes?: string[];
  demonyms?: Record<string, { f: string; m: string }>;
}

export type ActiveTab = 'explore' | 'compare' | 'quiz' | 'challenges' | 'favorites';

export interface QuizQuestion {
  type: 'flag' | 'capital' | 'region';
  questionText: string;
  flagUrl?: string;
  options: string[];
  correctAnswer: string;
  countryCode: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  questions: QuizQuestion[];
  score: number;
  streak: number;
  isAnswered: boolean;
  selectedAnswer: string | null;
  timeLeft: number;
  gameOver: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
}
