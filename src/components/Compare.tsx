import { useState, useEffect } from 'react';
import type { Country } from '../types';

interface CompareProps {
  countries: Country[];
  initialCountry: Country | null;
}

export default function Compare({ countries, initialCountry }: CompareProps) {
  const [countryA, setCountryA] = useState<Country | null>(null);
  const [countryB, setCountryB] = useState<Country | null>(null);
  const [countryC, setCountryC] = useState<Country | null>(null);

  // Search input values
  const [searchA, setSearchA] = useState('');
  const [searchB, setSearchB] = useState('');
  const [searchC, setSearchC] = useState('');

  // Dropdown visibility
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);
  const [showC, setShowC] = useState(false);

  // Set initial country if navigated from Dashboard
  useEffect(() => {
    if (initialCountry) {
      setCountryA(initialCountry);
      setSearchA(initialCountry.name.common);
      // Load a default for Country B so they see a comparison immediately
      const defaultB = countries.find(c => c.cca3 !== initialCountry.cca3 && (c.name.common === 'Germany' || c.name.common === 'Japan')) || countries.find(c => c.cca3 !== initialCountry.cca3);
      if (defaultB) {
        setCountryB(defaultB);
        setSearchB(defaultB.name.common);
      }
    } else {
      // Pick defaults
      const japan = countries.find(c => c.name.common === 'Japan') || countries[0];
      const germany = countries.find(c => c.name.common === 'Germany') || countries[1];
      if (japan) {
        setCountryA(japan);
        setSearchA(japan.name.common);
      }
      if (germany) {
        setCountryB(germany);
        setSearchB(germany.name.common);
      }
    }
  }, [initialCountry, countries]);

  // Filter countries for autocomplete
  const filterCountries = (search: string) => {
    if (!search) return [];
    return countries
      .filter(c => c.name?.common && c.name.common.toLowerCase().includes(search.toLowerCase()))
      .slice(0, 5);
  };

  const selectCountry = (c: Country, slot: 'A' | 'B' | 'C') => {
    if (slot === 'A') {
      setCountryA(c);
      setSearchA(c.name.common);
      setShowA(false);
    } else if (slot === 'B') {
      setCountryB(c);
      setSearchB(c.name.common);
      setShowB(false);
    } else {
      setCountryC(c);
      setSearchC(c.name.common);
      setShowC(false);
    }
  };

  const formatPop = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    return num.toLocaleString();
  };

  const getLanguages = (c: Country) => {
    return c.languages ? Object.values(c.languages).join(', ') : 'N/A';
  };

  const getCurrency = (c: Country) => {
    if (!c.currencies) return 'N/A';
    const first = Object.entries(c.currencies)[0];
    if (!first || !first[1]) return 'N/A';
    return `${first[0]} (${first[1].symbol || ''})`;
  };

  // Math differences helper (between A and B)
  const getDiffStr = (valA: number, valB: number, formatter = (n: number) => n.toLocaleString()) => {
    const diff = valA - valB;
    if (diff === 0) return 'Equal';
    return diff > 0 ? `+${formatter(diff)}` : `-${formatter(Math.abs(diff))}`;
  };

  // Chart relative values
  const maxPopulation = Math.max(
    Number(countryA?.population) || 0,
    Number(countryB?.population) || 0,
    Number(countryC?.population) || 0,
    1
  );

  const maxArea = Math.max(
    Number(countryA?.area) || 0,
    Number(countryB?.area) || 0,
    Number(countryC?.area) || 0,
    1
  );

  return (
    <div className="space-y-10">
      {/* Header section */}
      <section className="space-y-4">
        <div>
          <span className="font-data-label text-data-label text-primary uppercase tracking-widest block mb-1">
            Nations in Contrast
          </span>
          <h1 className="font-display-lg text-headline-md md:text-display-lg text-on-background leading-tight">
            Cinematic Cartography
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-2">
            Contrast global metrics through high-precision data overlays. Select up to three nations to begin deep exploration.
          </p>
        </div>

        {/* Search selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 glass-panel p-6 rounded-xl relative z-30">
          {/* Selector A */}
          <div className="space-y-1 relative">
            <label className="font-data-label text-data-label text-primary uppercase tracking-wider block">
              Country A
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchA}
                onChange={(e) => {
                  setSearchA(e.target.value);
                  setShowA(true);
                }}
                onFocus={() => setShowA(true)}
                placeholder="Search country A..."
                className="w-full etched-input border border-outline-variant/50 focus:border-primary text-on-surface px-4 py-2.5 rounded-lg outline-none transition-all font-body-md"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
            </div>
            {showA && filterCountries(searchA).length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-surface-container border border-outline-variant/30 rounded-lg shadow-2xl overflow-hidden z-40">
                {filterCountries(searchA).map(c => (
                  <button
                    key={c.cca3}
                    onClick={() => selectCountry(c, 'A')}
                    className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm transition-colors flex items-center gap-2"
                  >
                    <img src={c.flags?.png || c.flags?.svg || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                    <span>{c.name.common}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selector B */}
          <div className="space-y-1 relative">
            <label className="font-data-label text-data-label text-primary uppercase tracking-wider block">
              Country B
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchB}
                onChange={(e) => {
                  setSearchB(e.target.value);
                  setShowB(true);
                }}
                onFocus={() => setShowB(true)}
                placeholder="Search country B..."
                className="w-full etched-input border border-outline-variant/50 focus:border-primary text-on-surface px-4 py-2.5 rounded-lg outline-none transition-all font-body-md"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
            </div>
            {showB && filterCountries(searchB).length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-surface-container border border-outline-variant/30 rounded-lg shadow-2xl overflow-hidden z-40">
                {filterCountries(searchB).map(c => (
                  <button
                    key={c.cca3}
                    onClick={() => selectCountry(c, 'B')}
                    className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm transition-colors flex items-center gap-2"
                  >
                    <img src={c.flags?.png || c.flags?.svg || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                    <span>{c.name.common}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selector C */}
          <div className="space-y-1 relative">
            <label className="font-data-label text-data-label text-outline uppercase tracking-wider block">
              Country C (Optional)
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchC}
                onChange={(e) => {
                  setSearchC(e.target.value);
                  setShowC(true);
                }}
                onFocus={() => setShowC(true)}
                placeholder="Add country C..."
                className="w-full etched-input border border-outline-variant/30 border-dashed focus:border-primary text-on-surface px-4 py-2.5 rounded-lg outline-none transition-all italic font-body-md"
              />
              {countryC ? (
                <button
                  onClick={() => {
                    setCountryC(null);
                    setSearchC('');
                  }}
                  className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-error transition-colors"
                >
                  close
                </button>
              ) : (
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant">
                  add
                </span>
              )}
            </div>
            {showC && filterCountries(searchC).length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-surface-container border border-outline-variant/30 rounded-lg shadow-2xl overflow-hidden z-40">
                {filterCountries(searchC).map(c => (
                  <button
                    key={c.cca3}
                    onClick={() => selectCountry(c, 'C')}
                    className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm transition-colors flex items-center gap-2"
                  >
                    <img src={c.flags?.png || c.flags?.svg || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                    <span>{c.name.common}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Comparison results */}
      {countryA && countryB ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter relative z-10">
          {/* Main Comparison Table */}
          <div className="lg:col-span-8 glass-panel rounded-xl overflow-hidden flex flex-col shadow-xl">
            <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-high/40">
              <h2 className="font-headline-sm text-headline-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">analytics</span>
                Core Statistics
              </h2>
              <span className="font-data-value text-xs bg-primary/10 text-primary px-3 py-1 rounded">
                COMP_ANALYSIS: LIVE
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/30 font-data-label text-data-label text-outline uppercase">
                    <th className="px-6 py-4 font-medium">Metric</th>
                    <th className="px-6 py-4 font-medium flex items-center gap-2">
                      <img src={countryA.flags?.png || countryA.flags?.svg || `https://flagcdn.com/w320/${countryA.cca2 ? countryA.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                      {countryA.name.common}
                    </th>
                    <th className="px-6 py-4 font-medium">
                      <div className="flex items-center gap-2">
                        <img src={countryB.flags?.png || countryB.flags?.svg || `https://flagcdn.com/w320/${countryB.cca2 ? countryB.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                        {countryB.name.common}
                      </div>
                    </th>
                    {countryC && (
                      <th className="px-6 py-4 font-medium">
                        <div className="flex items-center gap-2">
                          <img src={countryC.flags?.png || countryC.flags?.svg || `https://flagcdn.com/w320/${countryC.cca2 ? countryC.cca2.toLowerCase() : ''}.png`} alt="" className="w-5 h-3 object-cover rounded-xs" />
                          {countryC.name.common}
                        </div>
                      </th>
                    )}
                    {!countryC && <th className="px-6 py-4 font-medium">Variance (A - B)</th>}
                  </tr>
                </thead>
                <tbody className="font-body-md divide-y divide-outline-variant/20">
                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Population</td>
                    <td className="px-6 py-5 font-data-value text-secondary">
                      {formatPop(Number(countryA.population) || 0)}
                    </td>
                    <td className="px-6 py-5 font-data-value text-on-surface">
                      {formatPop(Number(countryB.population) || 0)}
                    </td>
                    {countryC && (
                      <td className="px-6 py-5 font-data-value text-on-surface">
                        {formatPop(Number(countryC.population) || 0)}
                      </td>
                    )}
                    {!countryC && (
                      <td className="px-6 py-5 text-outline font-data-value">
                        {getDiffStr(Number(countryA.population) || 0, Number(countryB.population) || 0, formatPop)}
                      </td>
                    )}
                  </tr>

                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Area (km²)</td>
                    <td className="px-6 py-5 font-data-value text-on-surface">
                      {(Number(countryA.area) || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-5 font-data-value text-secondary">
                      {(Number(countryB.area) || 0).toLocaleString()}
                    </td>
                    {countryC && (
                      <td className="px-6 py-5 font-data-value text-on-surface">
                        {(Number(countryC.area) || 0).toLocaleString()}
                      </td>
                    )}
                    {!countryC && (
                      <td className="px-6 py-5 text-outline font-data-value">
                        {getDiffStr(Number(countryA.area) || 0, Number(countryB.area) || 0)}
                      </td>
                    )}
                  </tr>

                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Density (/km²)</td>
                    <td className="px-6 py-5 font-data-value text-tertiary">
                      {Math.round((Number(countryA.population) || 0) / (Number(countryA.area) || 1))}
                    </td>
                    <td className="px-6 py-5 font-data-value text-on-surface">
                      {Math.round((Number(countryB.population) || 0) / (Number(countryB.area) || 1))}
                    </td>
                    {countryC && (
                      <td className="px-6 py-5 font-data-value text-on-surface">
                        {Math.round((Number(countryC.population) || 0) / (Number(countryC.area) || 1))}
                      </td>
                    )}
                    {!countryC && (
                      <td className="px-6 py-5 text-outline font-data-value">
                        {getDiffStr(
                          Math.round((Number(countryA.population) || 0) / (Number(countryA.area) || 1)),
                          Math.round((Number(countryB.population) || 0) / (Number(countryB.area) || 1))
                        )}
                      </td>
                    )}
                  </tr>

                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Capital</td>
                    <td className="px-6 py-5 text-on-surface">{countryA.capital?.[0] || 'N/A'}</td>
                    <td className="px-6 py-5 text-on-surface">{countryB.capital?.[0] || 'N/A'}</td>
                    {countryC && (
                      <td className="px-6 py-5 text-on-surface">{countryC.capital?.[0] || 'N/A'}</td>
                    )}
                    {!countryC && <td className="px-6 py-5 text-outline font-data-value">—</td>}
                  </tr>

                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Languages</td>
                    <td className="px-6 py-5 text-on-surface text-sm truncate max-w-[150px]" title={getLanguages(countryA)}>
                      {getLanguages(countryA)}
                    </td>
                    <td className="px-6 py-5 text-on-surface text-sm truncate max-w-[150px]" title={getLanguages(countryB)}>
                      {getLanguages(countryB)}
                    </td>
                    {countryC && (
                      <td className="px-6 py-5 text-on-surface text-sm truncate max-w-[150px]" title={getLanguages(countryC)}>
                        {getLanguages(countryC)}
                      </td>
                    )}
                    {!countryC && <td className="px-6 py-5 text-outline font-data-value">—</td>}
                  </tr>

                  <tr className="hover:bg-primary/5 transition-colors group">
                    <td className="px-6 py-5 text-on-surface-variant">Currency</td>
                    <td className="px-6 py-5 text-on-surface">{getCurrency(countryA)}</td>
                    <td className="px-6 py-5 text-on-surface">{getCurrency(countryB)}</td>
                    {countryC && (
                      <td className="px-6 py-5 text-on-surface">{getCurrency(countryC)}</td>
                    )}
                    {!countryC && <td className="px-6 py-5 text-outline font-data-value">—</td>}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual Dynamics Side Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="glass-panel rounded-xl p-6 flex-grow flex flex-col shadow-lg border-primary/10">
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6">Dynamics</h3>
              
              <div className="flex-grow flex flex-col justify-center gap-6 py-4">
                {/* Population comparison bars */}
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="font-data-label text-data-label text-on-surface-variant uppercase">
                      Relative Population
                    </span>
                  </div>
                  
                  {/* Bar A */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-data-value">
                      <span className="text-secondary">{countryA.name.common}</span>
                      <span>{Math.round(((Number(countryA.population) || 0) / maxPopulation) * 100)}%</span>
                    </div>
                    <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                      <div
                        className="h-full bg-secondary transition-all duration-500 relative"
                        style={{ width: `${((Number(countryA.population) || 0) / maxPopulation) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Bar B */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-data-value">
                      <span className="text-primary">{countryB.name.common}</span>
                      <span>{Math.round(((Number(countryB.population) || 0) / maxPopulation) * 100)}%</span>
                    </div>
                    <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                      <div
                        className="h-full bg-primary transition-all duration-500 relative"
                        style={{ width: `${((Number(countryB.population) || 0) / maxPopulation) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Bar C */}
                  {countryC && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-data-value">
                        <span className="text-tertiary">{countryC.name.common}</span>
                        <span>{Math.round(((Number(countryC.population) || 0) / maxPopulation) * 100)}%</span>
                      </div>
                      <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                        <div
                          className="h-full bg-tertiary transition-all duration-500 relative"
                          style={{ width: `${((Number(countryC.population) || 0) / maxPopulation) * 100}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_2s_infinite]"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Area comparison bars */}
                <div className="space-y-2 pt-4 border-t border-outline-variant/20">
                  <div className="flex justify-between items-end">
                    <span className="font-data-label text-data-label text-on-surface-variant uppercase">
                      Relative Landmass
                    </span>
                  </div>

                  {/* Area A */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-data-value">
                      <span className="text-secondary">{countryA.name.common}</span>
                      <span>{Math.round(((Number(countryA.area) || 0) / maxArea) * 100)}%</span>
                    </div>
                    <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                      <div
                        className="h-full bg-secondary transition-all duration-500 relative"
                        style={{ width: `${((Number(countryA.area) || 0) / maxArea) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Area B */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-data-value">
                      <span className="text-primary">{countryB.name.common}</span>
                      <span>{Math.round(((Number(countryB.area) || 0) / maxArea) * 100)}%</span>
                    </div>
                    <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                      <div
                        className="h-full bg-primary transition-all duration-500 relative"
                        style={{ width: `${((Number(countryB.area) || 0) / maxArea) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Area C */}
                  {countryC && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-data-value">
                        <span className="text-tertiary">{countryC.name.common}</span>
                        <span>{Math.round(((Number(countryC.area) || 0) / maxArea) * 100)}%</span>
                      </div>
                      <div className="h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/30">
                        <div
                          className="h-full bg-tertiary transition-all duration-500 relative"
                          style={{ width: `${((Number(countryC.area) || 0) / maxArea) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="pt-6 border-t border-outline-variant/30 mt-auto">
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  Comparative analysis indicates significant variance in Net Landmass and demographic distributions.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 glass-panel rounded-xl">
          <p className="text-on-surface-variant italic">Select at least Country A and Country B to compare.</p>
        </div>
      )}
    </div>
  );
}
