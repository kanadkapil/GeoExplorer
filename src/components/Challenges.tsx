import { useState, useEffect } from 'react';
import type { Country, Achievement } from '../types';
import confetti from 'canvas-confetti';

interface ChallengesProps {
  countries: Country[];
}

export default function Challenges({ countries }: ChallengesProps) {
  const [activeGame, setActiveGame] = useState<'menu' | 'capitals' | 'ranking'>('menu');
  
  // State for Capital Guesser
  const [capitalQuestion, setCapitalQuestion] = useState<{
    country: Country;
    options: string[];
  } | null>(null);
  const [capitalScore, setCapitalScore] = useState(0);
  const [capitalAnswered, setCapitalAnswered] = useState<string | null>(null);
  
  // State for Population Ranking
  const [rankingPool, setRankingPool] = useState<Country[]>([]);
  const [rankingAnswer, setRankingAnswer] = useState<string[]>([]); // User's ranking order (cca3)
  const [rankingStatus, setRankingStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  // Load accomplishments/achievements
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: 'first_click', title: 'First Steps', description: 'Click any country on the world map', unlocked: false, icon: 'explore' },
    { id: 'save_fav', title: 'Global Nomad', description: 'Bookmark at least 3 countries', unlocked: false, icon: 'bookmarks' },
    { id: 'compare_3', title: 'Data Analyst', description: 'Compare countries side-by-side', unlocked: false, icon: 'analytics' },
    { id: 'streak_5', title: 'On Fire', description: 'Build a quiz streak of 5 correct answers', unlocked: false, icon: 'local_fire_department' },
    { id: 'rank_pro', title: 'Demography Expert', description: 'Successfully solve a population ranking puzzle', unlocked: false, icon: 'sort' }
  ]);

  useEffect(() => {
    // Read achievements from localStorage
    const saved = localStorage.getItem('world_explorer_achievements');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Record<string, boolean>;
        setAchievements(prev => prev.map(a => ({
          ...a,
          unlocked: !!parsed[a.id]
        })));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const unlockAchievement = (id: string) => {
    setAchievements(prev => {
      const updated = prev.map(a => a.id === id ? { ...a, unlocked: true } : a);
      const storageObj = updated.reduce((acc, a) => {
        acc[a.id] = a.unlocked;
        return acc;
      }, {} as Record<string, boolean>);
      localStorage.setItem('world_explorer_achievements', JSON.stringify(storageObj));
      return updated;
    });
  };

  // Capital Guesser Logic
  const startCapitalGame = () => {
    setCapitalScore(0);
    nextCapitalQuestion();
    setActiveGame('capitals');
  };

  const nextCapitalQuestion = () => {
    if (countries.length < 5) return;
    
    // Pick random country with a capital
    const validCountries = countries.filter(c => c.capital && c.capital.length > 0);
    const country = validCountries[Math.floor(Math.random() * validCountries.length)];
    const correctCapital = country.capital![0];

    // Pick 3 random wrong capitals
    const wrongPool = validCountries.filter(c => c.cca3 !== country.cca3);
    const wrongOptions = wrongPool
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(c => c.capital![0]);

    const options = [correctCapital, ...wrongOptions].sort(() => 0.5 - Math.random());

    setCapitalQuestion({ country, options });
    setCapitalAnswered(null);
  };

  const handleCapitalAnswer = (option: string) => {
    if (capitalAnswered !== null) return;
    setCapitalAnswered(option);

    const isCorrect = option === capitalQuestion?.country.capital?.[0];
    if (isCorrect) {
      setCapitalScore(prev => prev + 1);
      try {
        const confettiFunc = typeof confetti === 'function' ? confetti : (confetti as any)?.default;
        if (typeof confettiFunc === 'function') {
          confettiFunc({ particleCount: 40, spread: 40 });
        }
      } catch (err) {
        console.warn('Confetti error:', err);
      }
    }
  };

  // Population Ranking Logic
  const startRankingGame = () => {
    nextRankingQuestion();
    setActiveGame('ranking');
  };

  const nextRankingQuestion = () => {
    if (countries.length < 4) return;
    
    // Pick 3 distinct random countries
    const selected = [...countries]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    setRankingPool(selected);
    setRankingAnswer([]);
    setRankingStatus('idle');
  };

  const toggleRankingChoice = (cca3: string) => {
    if (rankingStatus !== 'idle') return;

    setRankingAnswer(prev => {
      if (prev.includes(cca3)) {
        return prev.filter(code => code !== cca3);
      }
      return [...prev, cca3];
    });
  };

  const checkRankingAnswer = () => {
    if (rankingAnswer.length < 3) return;

    // Correct order: sorted desc by population
    const correctOrder = [...rankingPool]
      .sort((a, b) => (Number(b.population) || 0) - (Number(a.population) || 0))
      .map(c => c.cca3);

    const isCorrect = rankingAnswer.every((val, idx) => val === correctOrder[idx]);

    if (isCorrect) {
      setRankingStatus('correct');
      unlockAchievement('rank_pro');
      try {
        const confettiFunc = typeof confetti === 'function' ? confetti : (confetti as any)?.default;
        if (typeof confettiFunc === 'function') {
          confettiFunc({
            particleCount: 100,
            spread: 80,
            colors: ['#a8caef', '#ebc078', '#71d7cd']
          });
        }
      } catch (err) {
        console.warn('Confetti error:', err);
      }
    } else {
      setRankingStatus('incorrect');
    }
  };

  // Render Capitals Guesser Game
  if (activeGame === 'capitals' && capitalQuestion) {
    return (
      <div className="max-w-xl mx-auto py-6 px-4 space-y-6">
        {/* Header HUD */}
        <div className="flex justify-between items-center glass-panel px-4 py-3 rounded-lg text-sm">
          <button
            onClick={() => setActiveGame('menu')}
            className="flex items-center gap-1 text-primary font-bold transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Challenges
          </button>
          <div className="font-data-value text-secondary">
            Score: {capitalScore}
          </div>
        </div>

        {/* Question Panel */}
        <div className="glass bg-surface-container-high/60 rounded-xl p-8 flex flex-col items-center gap-6 shadow-2xl">
          <h2 className="font-display-lg text-headline-sm text-center text-on-surface">
            What is the capital of <span className="text-secondary">{capitalQuestion.country.name.common}</span>?
          </h2>

          <div className="w-16 h-10 border border-outline-variant/30 rounded overflow-hidden shadow">
            <img
              src={capitalQuestion.country.flags?.png || capitalQuestion.country.flags?.svg || `https://flagcdn.com/w320/${capitalQuestion.country.cca2 ? capitalQuestion.country.cca2.toLowerCase() : ''}.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
            {capitalQuestion.options.map((option, idx) => {
              const hasAnswered = capitalAnswered !== null;
              const isCorrectOpt = option === capitalQuestion.country.capital?.[0];
              const isSelected = capitalAnswered === option;

              let btnStyle = 'border-outline-variant/40 bg-surface-container-low hover:bg-surface-bright hover:border-primary';

              if (hasAnswered) {
                if (isCorrectOpt) btnStyle = 'border-tertiary bg-tertiary/10 text-tertiary correct-pop';
                else if (isSelected) btnStyle = 'border-error bg-error/10 text-error shake';
                else btnStyle = 'border-outline-variant/10 opacity-50';
              }

              return (
                <button
                  key={idx}
                  disabled={hasAnswered}
                  onClick={() => handleCapitalAnswer(option)}
                  className={`w-full p-4 rounded-lg text-center font-bold border transition-all active:scale-95 text-sm ${btnStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {capitalAnswered !== null && (
            <button
              onClick={nextCapitalQuestion}
              className="mt-6 bg-primary text-on-primary font-data-label uppercase tracking-widest px-8 py-3 rounded-lg shadow-md hover:brightness-110 active:scale-95 transition-all text-xs font-semibold"
            >
              Next Question
            </button>
          )}
        </div>
      </div>
    );
  }

  // Render Population Ranking Game
  if (activeGame === 'ranking') {
    return (
      <div className="max-w-2xl mx-auto py-6 px-4 space-y-6">
        {/* Header HUD */}
        <div className="flex justify-between items-center glass-panel px-4 py-3 rounded-lg text-sm">
          <button
            onClick={() => setActiveGame('menu')}
            className="flex items-center gap-1 text-primary font-bold transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Challenges
          </button>
          <div className="font-data-label text-[10px] text-outline uppercase tracking-wider">
            Demography Sorting
          </div>
        </div>

        {/* Puzzle Card */}
        <div className="glass bg-surface-container-high/60 rounded-xl p-8 flex flex-col items-center gap-6 shadow-2xl">
          <h2 className="font-display-lg text-headline-sm text-center text-on-surface">
            Rank by Population Size
          </h2>
          <p className="font-body-md text-xs text-on-surface-variant text-center max-w-sm">
            Select the countries in order from **most populous** to **least populous**.
          </p>

          {/* Cards to sort */}
          <div className="grid grid-cols-3 gap-4 w-full mt-4">
            {rankingPool.map((c) => {
              const orderIdx = rankingAnswer.indexOf(c.cca3);
              const isSelected = orderIdx !== -1;

              return (
                <button
                  key={c.cca3}
                  disabled={rankingStatus !== 'idle'}
                  onClick={() => toggleRankingChoice(c.cca3)}
                  className={`relative flex flex-col items-center justify-between p-4 rounded-xl border h-36 transition-all active:scale-95 ${
                    isSelected
                      ? 'border-secondary bg-secondary/5 shadow-md shadow-secondary/5'
                      : 'border-outline-variant/30 bg-surface-container-low hover:border-primary/50'
                  }`}
                >
                  {/* Selection Badge Number */}
                  {isSelected && (
                    <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-data-value text-xs">
                      {orderIdx + 1}
                    </span>
                  )}

                  <div className="w-14 h-9 border border-outline-variant/20 rounded overflow-hidden mt-2">
                    <img src={c.flags?.png || c.flags?.svg || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-bold text-xs text-on-surface text-center truncate w-full px-1">
                    {c.name.common}
                  </span>
                  
                  {/* Reveal Answer if solved */}
                  {rankingStatus !== 'idle' && (
                    <span className="font-data-value text-[10px] text-outline mt-1 bg-surface-container-high px-2 py-0.5 rounded">
                      {c.population !== undefined && c.population !== null
                        ? c.population >= 1e6
                          ? `${(c.population / 1e6).toFixed(1)}M`
                          : c.population.toLocaleString()
                        : 'N/A'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Reset / Check Answer HUD */}
          <div className="flex gap-4 w-full justify-center mt-6">
            {rankingStatus === 'idle' ? (
              <>
                <button
                  onClick={() => setRankingAnswer([])}
                  className="px-6 py-2.5 rounded-lg border border-outline-variant text-xs font-data-label uppercase hover:bg-white/5 active:scale-95 transition-all"
                >
                  Reset
                </button>
                <button
                  disabled={rankingAnswer.length < 3}
                  onClick={checkRankingAnswer}
                  className="px-6 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-data-label uppercase hover:brightness-110 active:scale-95 disabled:opacity-40 transition-all font-semibold"
                >
                  Check Order
                </button>
              </>
            ) : (
              <div className="w-full flex flex-col items-center gap-4">
                {rankingStatus === 'correct' ? (
                  <p className="text-tertiary font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined">verified</span>
                    Excellent work! The ranking is correct.
                  </p>
                ) : (
                  <p className="text-error font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined">report</span>
                    Incorrect ranking order. Try again!
                  </p>
                )}

                <button
                  onClick={nextRankingQuestion}
                  className="bg-primary text-on-primary font-data-label uppercase tracking-widest px-8 py-3 rounded-lg shadow-md hover:brightness-110 active:scale-95 transition-all text-xs font-semibold"
                >
                  Next Challenge
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render main challenges menu
  return (
    <div className="space-y-10">
      {/* Overview Header */}
      <div>
        <span className="font-data-label text-data-label text-primary uppercase tracking-widest block mb-1">
          Geo Challenges
        </span>
        <h1 className="font-display-lg text-headline-md md:text-display-lg text-on-background leading-tight">
          Explorer Competency
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-2">
          Hone your geographic skills, conquer ranking puzzles, and track your explorer milestones.
        </p>
      </div>

      {/* Grid of game mode cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Capitals guesser */}
        <div className="glass-panel p-6 rounded-xl hover:border-primary/50 transition-all flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
              <span className="material-symbols-outlined text-2xl">location_city</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Capital City Guesser</h3>
            <p className="font-body-md text-sm text-on-surface-variant">
              Guess the capital cities of sovereign nations across various regions. Quick trivia to boost recall.
            </p>
          </div>
          <button
            onClick={startCapitalGame}
            className="mt-8 bg-primary text-on-primary font-data-label text-xs uppercase tracking-widest py-3 rounded-lg hover:brightness-110 transition-all active:scale-95 font-semibold"
          >
            Launch Capitals Quiz
          </button>
        </div>

        {/* Population Ranker */}
        <div className="glass-panel p-6 rounded-xl hover:border-primary/50 transition-all flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary group-hover:bg-secondary/20 transition-all">
              <span className="material-symbols-outlined text-2xl">sort</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Demographic Sorting</h3>
            <p className="font-body-md text-sm text-on-surface-variant">
              Examine three random countries and order them based on their population count. High-accuracy data testing.
            </p>
          </div>
          <button
            onClick={startRankingGame}
            className="mt-8 bg-secondary text-on-secondary font-data-label text-xs uppercase tracking-widest py-3 rounded-lg hover:brightness-110 transition-all active:scale-95 font-semibold"
          >
            Launch Sorting Challenge
          </button>
        </div>
      </section>

      {/* Achievements board */}
      <section className="bg-surface-container-lowest/50 p-6 rounded-xl border border-outline-variant/20">
        <h3 className="font-headline-sm text-headline-sm text-on-surface text-center mb-6">
          Explorer Milestones
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`p-4 rounded-xl border flex flex-col items-center justify-between text-center transition-all ${
                a.unlocked
                  ? 'border-tertiary bg-tertiary/5 text-on-surface'
                  : 'border-outline-variant/20 bg-surface-container/30 opacity-60'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                a.unlocked ? 'bg-tertiary/20 text-tertiary' : 'bg-outline-variant/20 text-outline'
              }`}>
                <span className="material-symbols-outlined text-xl">{a.icon}</span>
              </div>
              <div>
                <h4 className="font-data-value text-xs uppercase tracking-wide truncate w-full max-w-[120px]">{a.title}</h4>
                <p className="text-[10px] text-on-surface-variant mt-1 leading-snug">
                  {a.description}
                </p>
              </div>
              <span className={`text-[10px] font-data-label uppercase tracking-widest mt-4 px-2 py-0.5 rounded ${
                a.unlocked ? 'bg-tertiary/20 text-tertiary' : 'bg-surface-container-high text-outline'
              }`}>
                {a.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
