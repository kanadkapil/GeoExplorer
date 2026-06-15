import type { Country } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface ExtraCountryData {
  largestCity: string;
  officialLanguage: string;
  gdp: string;
  gdpPerCapita: string;
  nativeName: string;
  drivingSide: 'Left' | 'Right';
  majorReligions: string;
  nationalMotto: string;
  nationalAnimal: string;
  nationalFlower: string;
  largestRiver: string;
  highestMountain: string;
  climateType: string;
  foundingYear: string;
  freedomFrom: string;
  literacyRank: string;
  footballPlayingNation: 'Yes' | 'No';
  demonym?: string;
}

const EXTRA_DATA: Record<string, ExtraCountryData> = {
  USA: {
    largestCity: "New York City",
    officialLanguage: "English (de facto)",
    gdp: "$28.78 Trillion",
    gdpPerCapita: "$85,400",
    nativeName: "United States",
    drivingSide: "Right",
    majorReligions: "Christianity (63%), Unaffiliated (29%), Others (8%)",
    nationalMotto: "In God We Trust",
    nationalAnimal: "American Bison",
    nationalFlower: "Rose",
    largestRiver: "Missouri River",
    highestMountain: "Denali (6,190 m)",
    climateType: "Temperate, Subtropical, Continental, Arid",
    foundingYear: "1776",
    freedomFrom: "Kingdom of Great Britain",
    literacyRank: "125th (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "American"
  },
  IND: {
    largestCity: "Mumbai",
    officialLanguage: "Hindi & English",
    gdp: "$3.94 Trillion",
    gdpPerCapita: "$2,730",
    nativeName: "भारत (Bhārat)",
    drivingSide: "Left",
    majorReligions: "Hinduism (79.8%), Islam (14.2%), Christianity (2.3%), Sikhism (1.7%)",
    nationalMotto: "Satyameva Jayate (Truth alone triumphs)",
    nationalAnimal: "Bengal Tiger",
    nationalFlower: "Lotus",
    largestRiver: "Ganges River",
    highestMountain: "Kanchenjunga (8,586 m)",
    climateType: "Tropical, Subtropical, Monsoon, Temperate",
    foundingYear: "1947",
    freedomFrom: "United Kingdom",
    literacyRank: "148th (77% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Indian"
  },
  JPN: {
    largestCity: "Tokyo",
    officialLanguage: "Japanese",
    gdp: "$4.11 Trillion",
    gdpPerCapita: "$33,100",
    nativeName: "日本 (Nihon)",
    drivingSide: "Left",
    majorReligions: "Shintoism (70.5%), Buddhism (67.2%)",
    nationalMotto: "N/A",
    nationalAnimal: "Green Pheasant",
    nationalFlower: "Cherry Blossom (Sakura)",
    largestRiver: "Shinano River",
    highestMountain: "Mount Fuji (3,776 m)",
    climateType: "Temperate, Oceanic",
    foundingYear: "660 BC (Traditional)",
    freedomFrom: "N/A",
    literacyRank: "1st (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Japanese"
  },
  DEU: {
    largestCity: "Berlin",
    officialLanguage: "German",
    gdp: "$4.59 Trillion",
    gdpPerCapita: "$54,300",
    nativeName: "Deutschland",
    drivingSide: "Right",
    majorReligions: "Christianity (50%), Unaffiliated (44%), Islam (5%)",
    nationalMotto: "Einigkeit und Recht und Freiheit (Unity and Justice and Freedom)",
    nationalAnimal: "Federal Eagle",
    nationalFlower: "Cornflower",
    largestRiver: "Rhine River",
    highestMountain: "Zugspitze (2,962 m)",
    climateType: "Temperate, Marine",
    foundingYear: "1871 (Unification)",
    freedomFrom: "N/A",
    literacyRank: "20th (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "German"
  },
  GBR: {
    largestCity: "London",
    officialLanguage: "English",
    gdp: "$3.50 Trillion",
    gdpPerCapita: "$51,200",
    nativeName: "United Kingdom",
    drivingSide: "Left",
    majorReligions: "Christianity (46.2%), Unaffiliated (37.2%), Islam (6.5%)",
    nationalMotto: "Dieu et mon droit (God and my right)",
    nationalAnimal: "Barbary Lion",
    nationalFlower: "Tudor Rose",
    largestRiver: "River Severn",
    highestMountain: "Ben Nevis (1,345 m)",
    climateType: "Temperate, Oceanic",
    foundingYear: "1707 (Union of Parliaments)",
    freedomFrom: "N/A",
    literacyRank: "22nd (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "British"
  },
  FRA: {
    largestCity: "Paris",
    officialLanguage: "French",
    gdp: "$3.13 Trillion",
    gdpPerCapita: "$47,400",
    nativeName: "France",
    drivingSide: "Right",
    majorReligions: "Christianity (50%), Unaffiliated (33%), Islam (4%)",
    nationalMotto: "Liberté, égalité, fraternité (Liberty, Equality, Fraternity)",
    nationalAnimal: "Gallic Rooster",
    nationalFlower: "Iris",
    largestRiver: "Loire River",
    highestMountain: "Mont Blanc (4,808 m)",
    climateType: "Temperate, Oceanic, Mediterranean",
    foundingYear: "843 (Treaty of Verdun)",
    freedomFrom: "N/A",
    literacyRank: "24th (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "French"
  },
  BRA: {
    largestCity: "São Paulo",
    officialLanguage: "Portuguese",
    gdp: "$2.33 Trillion",
    gdpPerCapita: "$11,300",
    nativeName: "Brasil",
    drivingSide: "Right",
    majorReligions: "Christianity (88.8%), Spiritism (2.2%)",
    nationalMotto: "Ordem e Progresso (Order and Progress)",
    nationalAnimal: "Rufous-bellied Thrush",
    nationalFlower: "Ipê-amarelo",
    largestRiver: "Amazon River",
    highestMountain: "Pico da Neblina (2,995 m)",
    climateType: "Tropical, Semiarid, Equatorial, Temperate",
    foundingYear: "1822",
    freedomFrom: "Kingdom of Portugal",
    literacyRank: "95th (94.3% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Brazilian"
  },
  RUS: {
    largestCity: "Moscow",
    officialLanguage: "Russian",
    gdp: "$2.05 Trillion",
    gdpPerCapita: "$14,300",
    nativeName: "Россия (Rossiya)",
    drivingSide: "Right",
    majorReligions: "Russian Orthodoxy (75%), Islam (5%), Others (20%)",
    nationalMotto: "N/A",
    nationalAnimal: "Russian Bear",
    nationalFlower: "Chamomile",
    largestRiver: "Lena River",
    highestMountain: "Mount Elbrus (5,642 m)",
    climateType: "Subarctic, Humid Continental, Polar",
    foundingYear: "862 (Traditional)",
    freedomFrom: "Mongol Khanate (1480)",
    literacyRank: "15th (99.7% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Russian"
  },
  CHN: {
    largestCity: "Shanghai",
    officialLanguage: "Standard Mandarin",
    gdp: "$18.53 Trillion",
    gdpPerCapita: "$13,100",
    nativeName: "中国 (Zhōngguó)",
    drivingSide: "Right",
    majorReligions: "Buddhist/Taoist (80%), Christian (3%-4%), Muslim (1%-2%)",
    nationalMotto: "N/A",
    nationalAnimal: "Giant Panda",
    nationalFlower: "Peony",
    largestRiver: "Yangtze River",
    highestMountain: "Mount Everest (8,848 m)",
    climateType: "Subtropical, Monsoonal, Arid, Continental",
    foundingYear: "221 BC (Qin Unification)",
    freedomFrom: "N/A",
    literacyRank: "80th (97.2% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Chinese"
  },
  CAN: {
    largestCity: "Toronto",
    officialLanguage: "English & French",
    gdp: "$2.24 Trillion",
    gdpPerCapita: "$54,900",
    nativeName: "Canada",
    drivingSide: "Right",
    majorReligions: "Christianity (53.3%), Unaffiliated (34.6%), Islam (4.9%)",
    nationalMotto: "A Mari usque ad Mare (From sea to sea)",
    nationalAnimal: "North American Beaver",
    nationalFlower: "Maple Leaf",
    largestRiver: "Mackenzie River",
    highestMountain: "Mount Logan (5,959 m)",
    climateType: "Subarctic, Continental, Polar",
    foundingYear: "1867",
    freedomFrom: "United Kingdom",
    literacyRank: "18th (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Canadian"
  },
  AUS: {
    largestCity: "Sydney",
    officialLanguage: "English (de facto)",
    gdp: "$1.79 Trillion",
    gdpPerCapita: "$65,900",
    nativeName: "Australia",
    drivingSide: "Left",
    majorReligions: "Christianity (43.9%), Unaffiliated (38.9%), Islam (3.2%)",
    nationalMotto: "N/A",
    nationalAnimal: "Red Kangaroo",
    nationalFlower: "Golden Wattle",
    largestRiver: "Murray River",
    highestMountain: "Mount Kosciuszko (2,228 m)",
    climateType: "Arid, Semi-arid, Temperate, Tropical",
    foundingYear: "1901",
    freedomFrom: "United Kingdom",
    literacyRank: "21st (99% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Australian"
  },
  ZAF: {
    largestCity: "Johannesburg",
    officialLanguage: "12 Official Languages",
    gdp: "$373 Billion",
    gdpPerCapita: "$6,100",
    nativeName: "South Africa",
    drivingSide: "Left",
    majorReligions: "Christianity (86%), Ancestral/Traditional (5%)",
    nationalMotto: "ǃke e꞉ ǀxarra ǁke (Diverse people unite)",
    nationalAnimal: "Springbok",
    nationalFlower: "King Protea",
    largestRiver: "Orange River",
    highestMountain: "Mafadi (3,450 m)",
    climateType: "Subtropical, Semi-arid, Temperate",
    foundingYear: "1910",
    freedomFrom: "United Kingdom",
    literacyRank: "115th (87% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "South African"
  },
  EGY: {
    largestCity: "Cairo",
    officialLanguage: "Arabic",
    gdp: "$395 Billion",
    gdpPerCapita: "$3,700",
    nativeName: "مصر (Miṣr)",
    drivingSide: "Right",
    majorReligions: "Islam (90%), Christianity (10%)",
    nationalMotto: "N/A",
    nationalAnimal: "Steppe Eagle",
    nationalFlower: "Egyptian Lotus",
    largestRiver: "Nile River",
    highestMountain: "Mount Catherine (2,629 m)",
    climateType: "Desert, Hot Arid, Mediterranean",
    foundingYear: "3100 BC (First Dynasty)",
    freedomFrom: "United Kingdom",
    literacyRank: "140th (71.2% literacy rate)",
    footballPlayingNation: "Yes",
    demonym: "Egyptian"
  }
};

interface DashboardProps {
  countries: Country[];
  selectedCountry: Country | null;
  onCountrySelect: (country: Country) => void;
  favorites: string[];
  toggleFavorite: (cca3: string) => void;
  onCompareSelect: (country: Country) => void;
}

export default function Dashboard({
  countries,
  selectedCountry,
  onCountrySelect,
  favorites: _favorites,
  toggleFavorite: _toggleFavorite,
  onCompareSelect: _onCompareSelect
}: DashboardProps) {

  // Global calculations
  const totalPopulation = countries.reduce((sum, c) => sum + (Number(c.population) || 0), 0);
  const averagePopulation = totalPopulation / (countries.length || 1);

  // Top 5 most populous
  const topPopulous = [...countries]
    .sort((a, b) => (Number(b.population) || 0) - (Number(a.population) || 0))
    .slice(0, 5)
    .map(c => ({
      name: c.name.common,
      population: Math.round((Number(c.population) || 0) / 1000000), // in millions
      cca3: c.cca3
    }));

  // Top 5 largest by area
  const topArea = [...countries]
    .sort((a, b) => (Number(b.area) || 0) - (Number(a.area) || 0))
    .slice(0, 5)
    .map(c => ({
      name: c.name.common,
      area: Math.round((Number(c.area) || 0) / 1000) / 1000, // in million sq km
      cca3: c.cca3
    }));

  // Continent stats
  const continentData = countries.reduce((acc, c) => {
    const r = c.region || 'Other';
    if (!acc[r]) acc[r] = { name: r, count: 0, population: 0 };
    acc[r].count += 1;
    acc[r].population += (Number(c.population) || 0);
    return acc;
  }, {} as Record<string, { name: string; count: number; population: number }>);

  const continents = Object.values(continentData);

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return num.toLocaleString();
    return num.toString();
  };

  // Render detail view if a country is selected
  if (selectedCountry) {
    const extra = EXTRA_DATA[selectedCountry.cca3];

    const getNativeName = (country: Country) => {
      const nativeObj = (country.name as any)?.native || (country.name as any)?.nativeName;
      if (nativeObj) {
        const keys = Object.keys(nativeObj);
        if (keys.length > 0) {
          return nativeObj[keys[0]]?.common || nativeObj[keys[0]]?.official || 'N/A';
        }
      }
      return EXTRA_DATA[country.cca3]?.nativeName || 'N/A';
    };

    const getDrivingSide = (country: Country) => {
      const code = country.cca3;
      if (EXTRA_DATA[code]?.drivingSide) {
        return EXTRA_DATA[code].drivingSide;
      }
      const leftDriving = ['GBR', 'IRL', 'AUS', 'NZL', 'JPN', 'IND', 'ZAF', 'IDN', 'THA', 'MYS', 'SGP', 'PAK', 'BGD', 'NPL', 'LKA', 'KEN', 'UGA', 'TZA', 'ZMB', 'ZWE', 'NAM', 'BWA', 'LSO', 'SWZ', 'SUR', 'GUY', 'JAM', 'BHS', 'BRB', 'CYP', 'MLT'];
      return leftDriving.includes(code) ? 'Left' : 'Right';
    };

    const getCallingCode = (country: Country) => {
      if (country.callingCodes && country.callingCodes.length > 0) {
        return country.callingCodes[0];
      }
      const anyCountry = country as any;
      if (anyCountry.idd?.root) {
        return anyCountry.idd.root + (anyCountry.idd.suffixes?.[0] || '');
      }
      return 'N/A';
    };

    const getFootballPlayingNation = (country: Country) => {
      const code = country.cca3;
      if (EXTRA_DATA[code]?.footballPlayingNation) {
        return EXTRA_DATA[code].footballPlayingNation;
      }
      return 'Yes';
    };

    const fieldList = [
      { label: 'Country Name', value: selectedCountry.name.common || 'N/A' },
      {
        label: 'Country Flag',
        value: (
          <img
            src={selectedCountry.flags?.png || `https://flagcdn.com/w320/${selectedCountry.cca2 ? selectedCountry.cca2.toLowerCase() : ''}.png`}
            alt={`${selectedCountry.name.common} flag`}
            className="w-10 h-6 object-cover rounded border border-outline-variant/30 shadow-xs"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        )
      },
      { label: 'Continent', value: selectedCountry.region || 'N/A' },
      { label: 'Flag Emoji', value: selectedCountry.flag || 'N/A' },
      {
        label: 'Official Flag Image',
        value: (
          <img
            src={selectedCountry.flags?.svg || selectedCountry.flags?.png || `https://flagcdn.com/svg/${selectedCountry.cca2 ? selectedCountry.cca2.toLowerCase() : ''}.svg`}
            alt={`${selectedCountry.name.common} official flag`}
            className="w-32 h-auto object-contain border border-outline-variant/30 rounded-lg shadow-sm"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        )
      },
      { label: 'Official Name', value: selectedCountry.name.official || 'N/A' },
      { label: 'Capital City', value: selectedCountry.capital?.join(', ') || 'N/A' },
      { label: 'Largest City', value: extra?.largestCity || 'N/A' },
      { label: 'Land Area', value: selectedCountry.area ? `${selectedCountry.area.toLocaleString()} km²` : 'N/A' },
      { label: 'Population', value: selectedCountry.population ? selectedCountry.population.toLocaleString() : 'N/A' },
      {
        label: 'Population Density',
        value: selectedCountry.area > 0 
          ? `${Math.round(selectedCountry.population / selectedCountry.area).toLocaleString()} /km²` 
          : 'N/A'
      },
      {
        label: 'Official Language',
        value: extra?.officialLanguage || (selectedCountry.languages ? Object.values(selectedCountry.languages)[0] : 'N/A')
      },
      { label: 'GDP', value: extra?.gdp || 'N/A' },
      { label: 'GDP Per Capita', value: extra?.gdpPerCapita || 'N/A' },
      { label: 'Currency', value: selectedCountry.currencies ? Object.values(selectedCountry.currencies)[0]?.name : 'N/A' },
      { label: 'Currency Symbol', value: selectedCountry.currencies ? Object.values(selectedCountry.currencies)[0]?.symbol : 'N/A' },
      { label: 'Native Name', value: getNativeName(selectedCountry) },
      { label: 'Country Code', value: selectedCountry.cca2 || 'N/A' },
      { label: 'ISO Code', value: selectedCountry.cca3 || 'N/A' },
      { label: 'Internet Domain', value: selectedCountry.tld?.join(', ') || 'N/A' },
      { label: 'Driving Side', value: getDrivingSide(selectedCountry) },
      { label: 'Calling Code', value: getCallingCode(selectedCountry) },
      { label: 'Common Languages', value: selectedCountry.languages ? Object.values(selectedCountry.languages).join(', ') : 'N/A' },
      { label: 'Demonym', value: selectedCountry.demonyms?.eng?.m || extra?.demonym || 'N/A' },
      { label: 'Major Religions', value: extra?.majorReligions || 'N/A' },
      { label: 'National Motto', value: extra?.nationalMotto || 'N/A' },
      { label: 'National Animal', value: extra?.nationalAnimal || 'N/A' },
      { label: 'National Flower', value: extra?.nationalFlower || 'N/A' },
      { label: 'Largest River', value: extra?.largestRiver || 'N/A' },
      { label: 'Highest Mountain', value: extra?.highestMountain || 'N/A' },
      { label: 'Climate Type', value: extra?.climateType || 'N/A' },
      { label: 'Founding Year', value: extra?.foundingYear || 'N/A' },
      { label: 'Freedom From', value: extra?.freedomFrom || 'N/A' },
      { label: 'Literacy Rank', value: extra?.literacyRank || 'N/A' },
      { label: 'Football Playing Nation (Yes / No)', value: getFootballPlayingNation(selectedCountry) }
    ];

    return (
      <div className="glass-panel rounded-xl p-6 flex flex-col gap-4 animate-pulse-ring/0 max-h-[600px]">
        {/* Header with Close Button */}
        <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
          <h2 className="font-display-lg text-lg font-bold text-secondary">
            Country Information
          </h2>
          <button
            onClick={() => onCountrySelect(null as any)}
            className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/5 border border-outline-variant/30 rounded-lg text-xs font-semibold text-primary transition-all active:scale-95 animate-pulse-ring/0"
          >
            <span className="material-symbols-outlined text-sm">close</span>
            Close
          </button>
        </div>

        {/* Scrollable List of 35 Fields */}
        <div className="overflow-y-auto pr-1 flex-grow space-y-2 max-h-[500px]">
          <div className="overflow-x-auto w-full">
            <table className="table table-compact w-full text-xs">
              <tbody>
                {fieldList.map((field, idx) => (
                  <tr key={idx} className="hover:bg-white/5 border-b border-outline-variant/10 transition-colors">
                    <td className="font-data-label text-[10px] text-on-surface-variant w-1/3 py-2 px-3 align-middle uppercase tracking-wider">
                      {field.label}
                    </td>
                    <td className="text-on-surface py-2 px-3 align-middle font-medium font-body-md">
                      {field.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Render global overview if no country is selected
  return (
    <div className="space-y-8 animate-pulse-ring/0">
      {/* Global Benchmarks Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Countries */}
        <div className="glass-panel p-4 rounded-xl hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col justify-between h-28">
          <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full -mr-8 -mt-8 blur-xl group-hover:bg-primary/10 transition-all"></div>
          <span className="font-data-label text-[10px] text-secondary tracking-wider uppercase block">Live Entities</span>
          <span className="font-data-value text-headline-sm text-secondary font-bold">
            {countries.length}
          </span>
          <span className="font-body-sm text-[11px] text-on-surface-variant">Sovereign Nations</span>
        </div>

        {/* Global Population */}
        <div className="glass-panel p-4 rounded-xl hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col justify-between h-28">
          <div className="absolute top-0 right-0 w-16 h-16 bg-tertiary/5 rounded-full -mr-8 -mt-8 blur-xl group-hover:bg-tertiary/10 transition-all"></div>
          <span className="font-data-label text-[10px] text-tertiary tracking-wider uppercase block">Global Population</span>
          <span className="font-data-value text-headline-sm text-tertiary font-bold">
            {formatNumber(totalPopulation)}
          </span>
          <span className="font-body-sm text-[11px] text-on-surface-variant">Human Density</span>
        </div>

        {/* Largest Landmass */}
        <div className="glass-panel p-4 rounded-xl hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col justify-between h-28">
          <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full -mr-8 -mt-8 blur-xl group-hover:bg-primary/10 transition-all"></div>
          <span className="font-data-label text-[10px] text-primary tracking-wider uppercase block">Max Landmass</span>
          <span className="font-data-value text-headline-sm text-primary font-bold">17.1M <span className="text-xs">km²</span></span>
          <span className="font-body-sm text-[11px] text-on-surface-variant">Russia</span>
        </div>

        {/* Average Country Population */}
        <div className="glass-panel p-4 rounded-xl hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col justify-between h-28">
          <div className="absolute top-0 right-0 w-16 h-16 bg-outline-variant/5 rounded-full -mr-8 -mt-8 blur-xl group-hover:bg-outline-variant/10 transition-all"></div>
          <span className="font-data-label text-[10px] text-outline tracking-wider uppercase block">Average Size</span>
          <span className="font-data-value text-headline-sm text-on-surface font-bold">
            {formatNumber(averagePopulation)}
          </span>
          <span className="font-body-sm text-[11px] text-on-surface-variant">Citizens / Nation</span>
        </div>
      </section>

      {/* Visualizations Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Populous Chart */}
        <div className="glass-panel rounded-xl p-6 flex flex-col h-[320px] shadow-lg">
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">groups</span>
            Most Populous Countries (Millions)
          </h3>
          <div className="flex-grow">
            <ResponsiveContainer width="99%" height="100%">
              <BarChart data={topPopulous}>
                <XAxis 
                  dataKey="name" 
                  stroke="#8d9198" 
                  fontSize={10} 
                  tickLine={false} 
                  tickFormatter={(val) => val.length > 10 ? `${val.slice(0, 10)}...` : val}
                />
                <YAxis stroke="#8d9198" fontSize={11} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{
                    background: '#1d2021',
                    border: '1px solid rgba(141, 145, 152, 0.3)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="population" fill="#ebc078" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Chart */}
        <div className="glass-panel rounded-xl p-6 flex flex-col h-[320px] shadow-lg">
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">landscape</span>
            Largest Countries by Area (Million km²)
          </h3>
          <div className="flex-grow">
            <ResponsiveContainer width="99%" height="100%">
              <BarChart data={topArea}>
                <XAxis 
                  dataKey="name" 
                  stroke="#8d9198" 
                  fontSize={10} 
                  tickLine={false} 
                  tickFormatter={(val) => val.length > 10 ? `${val.slice(0, 10)}...` : val}
                />
                <YAxis stroke="#8d9198" fontSize={11} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{
                    background: '#1d2021',
                    border: '1px solid rgba(141, 145, 152, 0.3)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="area" fill="#a8caef" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Continents Overview */}
      <section className="bg-surface-container-lowest/50 p-6 rounded-xl border border-outline-variant/20">
        <h3 className="font-headline-sm text-headline-sm text-on-surface text-center mb-6">
          Continent Breakdown
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {continents.map(c => (
            <div
              key={c.name}
              className="bg-surface-container p-4 rounded-xl border border-outline-variant/30 flex flex-col justify-between"
            >
              <h4 className="font-headline-sm text-base text-on-surface font-semibold">{c.name}</h4>
              <div className="mt-4 space-y-1">
                <p className="text-xs text-on-surface-variant font-data-label uppercase">
                  {c.count} Countries
                </p>
                <p className="font-data-value text-sm text-primary">
                  {formatNumber(c.population)} people
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
