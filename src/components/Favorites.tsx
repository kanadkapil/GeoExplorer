import type { Country } from '../types';

interface FavoritesProps {
  countries: Country[];
  favorites: string[];
  toggleFavorite: (cca3: string) => void;
  onCountrySelect: (country: Country) => void;
  setActiveTab: (tab: any) => void;
}

export default function Favorites({
  countries,
  favorites,
  toggleFavorite,
  onCountrySelect,
  setActiveTab
}: FavoritesProps) {
  
  // Resolve favorite codes to Country objects
  const favoriteCountries = countries.filter(c => favorites.includes(c.cca3));

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    return num.toLocaleString();
  };

  const handleCountryClick = (country: Country) => {
    onCountrySelect(country);
    setActiveTab('explore'); // Navigate to Explore page where the map focuses on the selected country!
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <span className="font-data-label text-data-label text-primary uppercase tracking-widest block mb-1">
          Saved Destinations
        </span>
        <h1 className="font-display-lg text-headline-md md:text-display-lg text-on-background leading-tight">
          Explorer Wishlist
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-2">
          Your bookmarked countries, custom notes, and travel wishlists gathered in a single dashboard.
        </p>
      </div>

      {favoriteCountries.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteCountries.map((c) => (
            <div
              key={c.cca3}
              className="glass-panel rounded-xl overflow-hidden hover:border-primary/50 transition-all flex flex-col group"
            >
              {/* Flag presentation */}
              <div className="relative h-40 overflow-hidden cursor-pointer" onClick={() => handleCountryClick(c)}>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10"></div>
                <img
                  src={c.flags?.svg || c.flags?.png || `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`}
                  alt={`${c.name.common} flag`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="font-data-label text-[9px] text-secondary tracking-widest uppercase block mb-1">
                    {c.region}
                  </span>
                  <h3 className="font-headline-sm text-lg text-white font-semibold">
                    {c.name.common}
                  </h3>
                </div>
              </div>

              {/* Stats & Actions */}
              <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                <div className="grid grid-cols-2 gap-4 text-xs font-body-md text-on-surface-variant">
                  <div className="space-y-1">
                    <span className="font-data-label text-[10px] text-outline uppercase block">Capital</span>
                    <span className="text-on-surface font-semibold truncate block">
                      {c.capital?.[0] || 'N/A'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="font-data-label text-[10px] text-outline uppercase block">Population</span>
                    <span className="text-on-surface font-semibold block">
                      {formatNumber(c.population)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-outline-variant/20">
                  <button
                    onClick={() => handleCountryClick(c)}
                    className="text-xs text-primary font-data-label hover:underline flex items-center gap-0.5"
                  >
                    EXPLORE <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                  <button
                    onClick={() => toggleFavorite(c.cca3)}
                    className="text-outline-variant hover:text-error transition-colors flex items-center justify-center p-1"
                    title="Remove from favorites"
                  >
                    <span className="material-symbols-outlined text-lg">bookmark_remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-xl border-dashed border-2 border-outline-variant/30 max-w-xl mx-auto space-y-4">
          <span className="material-symbols-outlined text-5xl text-outline-variant">
            bookmark_border
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">No Saved Destinations</h3>
          <p className="font-body-md text-sm text-on-surface-variant max-w-xs mx-auto">
            You haven't bookmarked any countries yet. Click on a country on the world map, then click "Save Country" to add it here.
          </p>
          <button
            onClick={() => setActiveTab('explore')}
            className="bg-primary text-on-primary font-data-label text-xs uppercase tracking-widest px-6 py-2.5 rounded-lg hover:brightness-110 active:scale-95 transition-all font-semibold"
          >
            Start Exploring
          </button>
        </div>
      )}
    </div>
  );
}
