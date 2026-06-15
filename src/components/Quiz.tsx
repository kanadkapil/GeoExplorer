import { useState, useEffect, useRef } from 'react';
import type { Country, QuizQuestion } from '../types';
import confetti from 'canvas-confetti';

interface QuizProps {
  countries: Country[];
}

export default function Quiz({ countries }: QuizProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameOver, setGameOver] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const timerRef = useRef<any>(null);
  const totalOffset = 150.8; // 2 * PI * r (24)

  // Generate 10 quiz questions based on difficulty
  const generateQuiz = () => {
    if (countries.length < 5) return;

    // Shuffle and pick 10 countries
    const shuffled = [...countries].sort(() => 0.5 - Math.random());
    const selectedCountries = shuffled.slice(0, 10);

    const generatedQuestions: QuizQuestion[] = selectedCountries.map((country) => {
      const correctName = country.name.common;
      let wrongOptions: string[] = [];

      if (difficulty === 'easy') {
        // Pick random countries from different regions
        const pool = countries.filter((c) => c.cca3 !== country.cca3 && c.region !== country.region);
        wrongOptions = pool.sort(() => 0.5 - Math.random()).slice(0, 3).map(c => c.name.common);
      } else if (difficulty === 'medium') {
        // Pick random countries from the same region
        let pool = countries.filter((c) => c.cca3 !== country.cca3 && c.region === country.region);
        if (pool.length < 3) {
          pool = countries.filter((c) => c.cca3 !== country.cca3);
        }
        wrongOptions = pool.sort(() => 0.5 - Math.random()).slice(0, 3).map(c => c.name.common);
      } else {
        // Hard: Pick random countries from the same subregion, or similar name patterns
        let pool = countries.filter((c) => c.cca3 !== country.cca3 && c.subregion === country.subregion);
        if (pool.length < 3) {
          pool = countries.filter((c) => c.cca3 !== country.cca3 && c.region === country.region);
        }
        wrongOptions = pool.sort(() => 0.5 - Math.random()).slice(0, 3).map(c => c.name.common);
      }

      // If we don't have enough options, fill from global list
      while (wrongOptions.length < 3) {
        const fallback = countries[Math.floor(Math.random() * countries.length)].name.common;
        if (fallback !== correctName && !wrongOptions.includes(fallback)) {
          wrongOptions.push(fallback);
        }
      }

      // Mix option choices
      const options = [correctName, ...wrongOptions].sort(() => 0.5 - Math.random());

      return {
        type: 'flag',
        questionText: 'Which country does this flag belong to?',
        flagUrl: country.flags?.svg || country.flags?.png || `https://flagcdn.com/svg/${country.cca2 ? country.cca2.toLowerCase() : ''}.svg`,
        options,
        correctAnswer: correctName,
        countryCode: country.cca2,
      };
    });

    setQuestions(generatedQuestions);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(15);
    setGameOver(false);
    setCorrectCount(0);
    setGameStarted(true);
  };

  // Timer logic
  useEffect(() => {
    if (!gameStarted || gameOver || selectedAnswer !== null) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    setTimeLeft(15);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Timeout = incorrect answer
          handleAnswer(null as any, '');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, currentIndex, selectedAnswer, gameOver]);

  const handleAnswer = (option: string | null, correctAns: string) => {
    if (selectedAnswer !== null) return; // already answered

    if (timerRef.current) clearInterval(timerRef.current);

    const isAnsCorrect = option === correctAns;
    setSelectedAnswer(option || 'TIMEOUT');
    setIsCorrect(isAnsCorrect);

    if (isAnsCorrect) {
      setScore(prev => prev + 250 + (streak * 25)); // point scaling with streak!
      setStreak(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      try {
        const confettiFunc = typeof confetti === 'function' ? confetti : (confetti as any)?.default;
        if (typeof confettiFunc === 'function') {
          confettiFunc({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.75 },
            colors: ['#a8caef', '#ebc078', '#71d7cd'],
          });
        }
      } catch (err) {
        console.warn('Confetti error:', err);
      }
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setTimeLeft(15);
    } else {
      setGameOver(true);
    }
  };

  // Render setup screen if game hasn't started
  if (!gameStarted) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4 text-center space-y-8">
        <div className="space-y-3">
          <span className="material-symbols-outlined text-6xl text-primary animate-[pulse-ring_3s_infinite]">
            quiz
          </span>
          <h1 className="font-display-lg text-headline-md font-bold tracking-tight text-on-surface">
            Cartographer's Flag Quiz
          </h1>
          <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
            Test your knowledge of world flags in a high-stakes, timed challenge. Score points, build your streak, and earn achievements!
          </p>
        </div>

        {/* Difficulty Selection */}
        <div className="glass-panel p-6 rounded-xl space-y-4">
          <h3 className="font-data-label text-data-label text-outline uppercase tracking-widest">
            Select Difficulty
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {(['easy', 'medium', 'hard'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`py-3 rounded-lg text-xs font-data-label uppercase tracking-widest transition-all active:scale-95 border ${
                  difficulty === level
                    ? level === 'easy'
                      ? 'bg-tertiary/20 border-tertiary text-tertiary font-bold'
                      : level === 'medium'
                      ? 'bg-primary/20 border-primary text-primary font-bold'
                      : 'bg-secondary/20 border-secondary text-secondary font-bold'
                    : 'bg-surface-container-high border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={generateQuiz}
          className="w-full bg-primary hover:brightness-110 text-on-primary font-data-label uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95 font-semibold"
        >
          Begin Quiz
        </button>
      </div>
    );
  }

  // Render game over screen
  if (gameOver) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    
    return (
      <div className="max-w-xl mx-auto py-12 px-4 text-center space-y-8">
        <div className="space-y-3">
          <span className="material-symbols-outlined text-6xl text-secondary">
            military_tech
          </span>
          <h1 className="font-display-lg text-headline-md font-bold tracking-tight text-on-surface">
            Quiz Complete
          </h1>
          <p className="font-body-md text-on-surface-variant">
            You've completed the challenge. Here are your final cartographic evaluation results:
          </p>
        </div>

        <div className="glass-panel p-6 rounded-xl grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center justify-center p-4 bg-surface-container/30 rounded-lg">
            <span className="text-xs font-data-label text-outline uppercase tracking-wider">Score</span>
            <span className="text-sm md:text-base font-data-value text-secondary mt-1">{score}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-surface-container/30 rounded-lg">
            <span className="text-xs font-data-label text-outline uppercase tracking-wider">Accuracy</span>
            <span className="text-sm md:text-base font-data-value text-tertiary mt-1">{accuracy}%</span>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-surface-container/30 rounded-lg">
            <span className="text-xs font-data-label text-outline uppercase tracking-wider">Difficulty</span>
            <span className="text-sm md:text-base font-data-value text-primary mt-1 capitalize">{difficulty}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setGameStarted(false)}
            className="flex-1 border border-outline text-on-surface font-data-label uppercase tracking-widest py-4 rounded-xl transition-all active:scale-95"
          >
            Change Settings
          </button>
          <button
            onClick={generateQuiz}
            className="flex-1 bg-primary text-on-primary font-data-label uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            Retry Challenge
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const offset = totalOffset - (timeLeft / 15) * totalOffset;

  return (
    <div className="max-w-2xl mx-auto px-4 space-y-6">
      {/* HUD Bar */}
      <div className="glass bg-surface-container-high/40 rounded-xl p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-8">
          <div className="flex flex-col">
            <span className="text-on-surface-variant font-data-label text-[10px] uppercase tracking-wider">Score</span>
            <span className="font-data-value text-xl text-secondary">
              {String(score).padStart(5, '0')}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-on-surface-variant font-data-label text-[10px] uppercase tracking-wider">Streak</span>
            <span className="font-data-value text-xl text-tertiary">
              🔥 {streak}
            </span>
          </div>
        </div>

        {/* Circular countdown */}
        <div className="relative flex items-center justify-center w-14 h-14">
          <svg className="w-full h-full">
            <circle
              className="text-outline-variant/10"
              cx="28"
              cy="28"
              fill="transparent"
              r="24"
              stroke="currentColor"
              stroke-width="3"
            />
            <circle
              className={`timer-circle ${timeLeft <= 5 ? 'text-error' : 'text-primary'}`}
              cx="28"
              cy="28"
              fill="transparent"
              r="24"
              stroke="currentColor"
              stroke-dasharray={totalOffset}
              stroke-dashoffset={offset}
              stroke-width="3"
            />
          </svg>
          <span className={`absolute font-data-value text-sm ${timeLeft <= 5 ? 'text-error animate-pulse' : 'text-primary'}`}>
            {timeLeft}
          </span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-on-surface-variant font-data-label text-[10px] uppercase tracking-wider">Question</span>
          <span className="font-data-value text-xl text-on-surface">
            {currentIndex + 1}/10
          </span>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="glass bg-surface-container-high/60 rounded-xl p-8 flex flex-col items-center gap-8 shadow-2xl relative overflow-hidden">
        <h2 className="font-display-lg text-headline-sm text-center text-on-surface mb-2">
          {currentQuestion.questionText}
        </h2>

        {/* Flag Image Container */}
        <div className="relative group select-none">
          <div className="absolute inset-0 bg-primary/15 blur-3xl rounded-lg opacity-80"></div>
          <div className="relative aspect-[3/2] w-64 md:w-80 overflow-hidden rounded-xl border border-outline-variant/40 shadow-2xl">
            <img
              src={currentQuestion.flagUrl}
              alt="National Flag to guess"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Option Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
          {currentQuestion.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx); // A, B, C, D
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === currentQuestion.correctAnswer;
            const hasAnswered = selectedAnswer !== null;

            let btnStyle = 'border-outline-variant/50 bg-surface-container-low/80 hover:bg-surface-bright hover:border-primary';
            let letterStyle = 'bg-outline-variant/30 text-on-surface group-hover:bg-primary/20 group-hover:text-primary';

            if (hasAnswered) {
              if (isCorrectOption) {
                // Highlight correct option in green
                btnStyle = 'border-tertiary bg-tertiary/10 text-tertiary correct-pop';
                letterStyle = 'bg-tertiary text-on-tertiary';
              } else if (isSelected && !isCorrect) {
                // Highlight selected wrong option in red
                btnStyle = 'border-error bg-error/10 text-error shake';
                letterStyle = 'bg-error text-on-error';
              } else {
                // Dim other options
                btnStyle = 'border-outline-variant/10 opacity-50 bg-surface-container-low/20';
              }
            }

            return (
              <button
                key={idx}
                disabled={hasAnswered}
                onClick={() => handleAnswer(option, currentQuestion.correctAnswer)}
                className={`group glass p-4 rounded-lg text-left transition-all active:scale-95 border flex items-center gap-4 ${btnStyle}`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-data-value text-sm transition-colors ${letterStyle}`}>
                  {letter}
                </span>
                <span className="font-body-md text-base text-on-surface font-medium">
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {/* Next Question / Timeout prompt */}
        {selectedAnswer !== null && (
          <div className="w-full flex justify-between items-center mt-4 border-t border-outline-variant/20 pt-6 animate-fade-in">
            <div>
              {isCorrect ? (
                <p className="text-tertiary font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined">check_circle</span>
                  Correct! +{250 + (streak - 1) * 25} points
                </p>
              ) : selectedAnswer === 'TIMEOUT' ? (
                <p className="text-error font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined">hourglass_empty</span>
                  Time's Up! The correct answer was {currentQuestion.correctAnswer}.
                </p>
              ) : (
                <p className="text-error font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined">cancel</span>
                  Incorrect. The correct answer was {currentQuestion.correctAnswer}.
                </p>
              )}
            </div>
            
            <button
              onClick={nextQuestion}
              className="bg-primary hover:brightness-110 text-on-primary font-data-label uppercase tracking-widest px-6 py-3 rounded-lg shadow-md hover:shadow-primary/20 active:scale-95 transition-all text-xs font-semibold"
            >
              {currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
