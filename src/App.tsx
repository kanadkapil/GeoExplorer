import { useState, useEffect } from 'react';
import type { Country, ActiveTab } from './types';
import { fetchAllCountries } from './utils/api';
import WorldMap from './components/WorldMap';
import Dashboard from './components/Dashboard';
import Compare from './components/Compare';
import Quiz from './components/Quiz';
import Challenges from './components/Challenges';
import Favorites from './components/Favorites';
import CountryInfoPanel from './components/CountryInfoPanel';
import './App.css';

export default function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [compareInitialCountry, setCompareInitialCountry] = useState<Country | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Load countries, favorites on mount
  useEffect(() => {
    async function loadData() {
      const data = await fetchAllCountries();
      setCountries(data);
      setLoading(false);
    }
    loadData();

    const savedFavs = localStorage.getItem('world_explorer_favorites');
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleFavorite = (cca3: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(cca3)
        ? prev.filter((code) => code !== cca3)
        : [...prev, cca3];
      localStorage.setItem('world_explorer_favorites', JSON.stringify(updated));

      // Unlock Achievement if bookmark limit reached
      if (updated.length >= 3) {
        unlockAchievementLocal('save_fav');
      }
      return updated;
    });
  };

  const unlockAchievementLocal = (id: string) => {
    const saved = localStorage.getItem('world_explorer_achievements');
    let parsed: Record<string, boolean> = {};
    if (saved) {
      try {
        parsed = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    parsed[id] = true;
    localStorage.setItem('world_explorer_achievements', JSON.stringify(parsed));
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    if (country) {
      unlockAchievementLocal('first_click');
    }
  };

  const handleCompareSelect = (country: Country) => {
    setCompareInitialCountry(country);
    unlockAchievementLocal('compare_3');
    setActiveTab('compare');
  };

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      html.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  // Search filter results
  const filteredSearchCountries = searchQuery
    ? countries
        .filter((c) =>
          c.name.common.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSearchSelect = (country: Country) => {
    handleCountrySelect(country);
    setSearchQuery('');
    setActiveTab('explore');
  };

  const startExploring = () => {
    const mapEl = document.getElementById('map-section');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center bg-background text-on-background">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="mt-4 font-data-label text-xs tracking-widest text-outline uppercase animate-pulse">
          Loading Cartography Data Packet...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background selection:bg-primary/30">
      {/* Top navigation bar */}
      <nav className="docked full-width top-0 sticky z-50 bg-surface-container/40 backdrop-blur-md shadow-sm border-b border-outline-variant/30 h-16">
        <div className="flex justify-between items-center px-gutter w-full max-w-screen-2xl mx-auto h-full">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => {
              setActiveTab('explore');
              setSelectedCountry(null);
            }}
          >
            <span className="font-headline-sm text-lg md:text-xl font-bold tracking-tight text-on-surface">
              World Explorer
            </span>
          </div>

          {/* Tab Navigation links (desktop) */}
          <div className="hidden md:flex items-center gap-6 font-body-md text-sm font-medium">
            <button
              onClick={() => {
                setActiveTab('explore');
                setCompareInitialCountry(null);
              }}
              className={`pb-1 transition-all ${
                activeTab === 'explore'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Explore
            </button>
            <button
              onClick={() => {
                setActiveTab('compare');
                setCompareInitialCountry(null);
              }}
              className={`pb-1 transition-all ${
                activeTab === 'compare'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Compare
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`pb-1 transition-all ${
                activeTab === 'quiz'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Quiz
            </button>
            <button
              onClick={() => setActiveTab('challenges')}
              className={`pb-1 transition-all ${
                activeTab === 'challenges'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Challenges
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`pb-1 transition-all ${
                activeTab === 'favorites'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Favorites
            </button>
          </div>

          {/* Global Autocomplete Search & Mode Toggle */}
          <div className="flex items-center gap-4 relative">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="etched-input border border-outline-variant/30 text-on-surface px-4 py-1.5 rounded-lg outline-none text-xs w-48 focus:w-64 focus:border-primary transition-all font-body-md"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-sm">
                search
              </span>
              {filteredSearchCountries.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-surface-container border border-outline-variant/30 rounded-lg shadow-2xl overflow-hidden z-50">
                  {filteredSearchCountries.map((c) => (
                    <button
                      key={c.cca3}
                      onClick={() => handleSearchSelect(c)}
                      className="w-full text-left px-3 py-2 hover:bg-white/5 text-xs transition-colors flex items-center gap-2"
                    >
                      <img
                        src={c.flags?.png || c.flags?.svg || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`}
                        alt=""
                        className="w-4 h-2.5 object-cover rounded-xs"
                      />
                      <span>{c.name.common}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={toggleDarkMode}
              className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-all active:scale-95 text-lg p-1.5 hover:bg-white/5 rounded-full"
            >
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Workspace Frame */}
      <main className="flex-grow max-w-screen-2xl mx-auto w-full px-gutter py-8">
        {activeTab === 'explore' && (
          <div className="space-y-10">
            {/* Cinematic landing hero block (only shown when no country selected) */}
            {selectedCountry === null && (
              <section className="relative w-full h-[450px] md:h-[500px] rounded-2xl overflow-hidden hero-gradient flex flex-col items-center justify-center text-center border border-outline-variant/20 shadow-2xl">
                <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-6">
                  <h1 className="font-display-lg text-display-lg-mobile md:text-[54px] font-bold text-on-background leading-none tracking-tight">
                    Explore Every Country on Earth
                  </h1>
                  <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
                    Uncover global statistics, demographic shifts, and cultural heritage through a lens of high-performance cinematic cartography.
                  </p>
                  <div className="flex items-center justify-center gap-4 pt-2">
                    <button
                      onClick={startExploring}
                      className="px-8 py-3.5 bg-primary text-on-primary font-bold rounded-xl active:scale-95 transition-all hover:shadow-[0_0_20px_rgba(168,202,239,0.3)] text-xs font-data-label uppercase tracking-widest"
                    >
                      Start Exploring
                    </button>
                    <button
                      onClick={() => setActiveTab('quiz')}
                      className="px-8 py-3.5 bg-surface-container-high hover:bg-surface-bright text-primary font-bold rounded-xl active:scale-95 transition-all border border-outline-variant/30 text-xs font-data-label uppercase tracking-widest"
                    >
                      Play Quiz
                    </button>
                  </div>
                </div>

                {/* Left side HUD */}
                <div className="absolute bottom-8 left-8 hidden lg:block text-left glass-panel p-4 rounded-xl">
                  <span className="font-data-label text-[9px] text-secondary tracking-widest uppercase block mb-1">
                    Live Entities
                  </span>
                  <span className="font-data-value text-headline-sm text-secondary font-bold odometer-spin block">
                    195
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-medium">
                    Sovereign Nations
                  </span>
                </div>

                {/* Right side HUD */}
                <div className="absolute bottom-8 right-8 hidden lg:block text-right glass-panel p-4 rounded-xl">
                  <span className="font-data-label text-[9px] text-tertiary tracking-widest uppercase block mb-1">
                    Human Density
                  </span>
                  <span className="font-data-value text-headline-sm text-tertiary font-bold odometer-spin block">
                    8.12B
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-medium">
                    Global Population
                  </span>
                </div>
              </section>
            )}

            {/* Core Interactive Layout (Map + global stats panel) */}
            <div id="map-section" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/* World map takes 7 cols on desktop */}
              <div className="lg:col-span-7 space-y-4">
                <WorldMap
                  countries={countries}
                  selectedCountry={selectedCountry}
                  onCountrySelect={handleCountrySelect}
                />
                <p className="text-center text-[11px] italic text-on-surface-variant/60 font-body-sm px-2">
                  <span className="material-symbols-outlined text-[13px] align-middle mr-1 not-italic">info</span>
                  Click directly on a country's territory on the atlas above to select it and reveal detailed country information below.
                </p>
              </div>

              {/* Global stats / overview panel takes 5 cols — always shows world data */}
              <div className="lg:col-span-5">
                <Dashboard
                  countries={countries}
                  selectedCountry={null}
                  onCountrySelect={handleCountrySelect}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  onCompareSelect={handleCompareSelect}
                />
              </div>
            </div>

            {/* ── Country Information Module ─────────────────────────────── */}
            {selectedCountry && (
              <section
                id="country-info-module"
                aria-label="Country Information Module"
              >
                {/* Section label */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <h2 className="font-headline-sm text-base font-semibold text-on-surface">
                    Country Information
                  </h2>
                  <div className="flex-1 h-px bg-outline-variant/20" />
                  <span className="font-data-label text-[10px] text-outline uppercase tracking-widest">
                    {selectedCountry.name.common}
                  </span>
                </div>
                <CountryInfoPanel
                  selectedCountry={selectedCountry}
                  onClose={() => setSelectedCountry(null)}
                />
              </section>
            )}
          </div>
        )}

        {activeTab === 'compare' && (
          <Compare
            countries={countries}
            initialCountry={compareInitialCountry}
          />
        )}

        {activeTab === 'quiz' && <Quiz countries={countries} />}

        {activeTab === 'challenges' && <Challenges countries={countries} />}

        {activeTab === 'favorites' && (
          <Favorites
            countries={countries}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onCountrySelect={handleCountrySelect}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="full-width bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
        <div className="max-w-screen-2xl mx-auto px-gutter py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-body-sm text-on-surface-variant">
          <div>
            <span className="font-headline-sm text-sm font-bold text-on-surface">
              World Explorer
            </span>
            <p className="mt-1 opacity-70">
              © 2026 World Explorer. Cinematic Cartography. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Support
            </a>
          </div>
        </div>
      </footer>

      {/* Bottom Nav Bar (Mobile View) */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-surface-container-high/90 backdrop-blur-xl border-t border-outline-variant/20 flex justify-around items-center px-4 z-50 md:hidden shadow-2xl">
        <button
          onClick={() => {
            setActiveTab('explore');
            setCompareInitialCountry(null);
          }}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'explore' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined">explore</span>
          <span className="text-[10px] font-data-label uppercase">Explore</span>
        </button>
        <button
          onClick={() => {
            setActiveTab('compare');
            setCompareInitialCountry(null);
          }}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'compare' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined">compare_arrows</span>
          <span className="text-[10px] font-data-label uppercase">Compare</span>
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'quiz' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined">quiz</span>
          <span className="text-[10px] font-data-label uppercase">Quiz</span>
        </button>
        <button
          onClick={() => setActiveTab('challenges')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'challenges' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined">trophy</span>
          <span className="text-[10px] font-data-label uppercase">Challenges</span>
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'favorites' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined">favorite</span>
          <span className="text-[10px] font-data-label uppercase">Saved</span>
        </button>
      </nav>
    </div>
  );
}
