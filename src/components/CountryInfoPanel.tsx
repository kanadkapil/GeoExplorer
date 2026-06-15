import { useEffect, useRef } from 'react';
import type { Country } from '../types';

// ─── Static extended data for 35-field display ─────────────────────────────────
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
    largestCity: 'New York City', officialLanguage: 'English (de facto)',
    gdp: '$28.78 Trillion', gdpPerCapita: '$85,400', nativeName: 'United States',
    drivingSide: 'Right', majorReligions: 'Christianity (63%), Unaffiliated (29%), Others (8%)',
    nationalMotto: 'In God We Trust', nationalAnimal: 'American Bison', nationalFlower: 'Rose',
    largestRiver: 'Missouri River', highestMountain: 'Denali (6,190 m)',
    climateType: 'Temperate, Subtropical, Continental, Arid', foundingYear: '1776',
    freedomFrom: 'Kingdom of Great Britain', literacyRank: '125th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'American',
  },
  IND: {
    largestCity: 'Mumbai', officialLanguage: 'Hindi & English',
    gdp: '$3.94 Trillion', gdpPerCapita: '$2,730', nativeName: 'भारत (Bhārat)',
    drivingSide: 'Left', majorReligions: 'Hinduism (79.8%), Islam (14.2%), Christianity (2.3%), Sikhism (1.7%)',
    nationalMotto: 'Satyameva Jayate (Truth alone triumphs)', nationalAnimal: 'Bengal Tiger', nationalFlower: 'Lotus',
    largestRiver: 'Ganges River', highestMountain: 'Kanchenjunga (8,586 m)',
    climateType: 'Tropical, Subtropical, Monsoon, Temperate', foundingYear: '1947',
    freedomFrom: 'United Kingdom', literacyRank: '148th (77% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Indian',
  },
  JPN: {
    largestCity: 'Tokyo', officialLanguage: 'Japanese',
    gdp: '$4.11 Trillion', gdpPerCapita: '$33,100', nativeName: '日本 (Nihon)',
    drivingSide: 'Left', majorReligions: 'Shintoism (70.5%), Buddhism (67.2%)',
    nationalMotto: 'N/A', nationalAnimal: 'Green Pheasant', nationalFlower: 'Cherry Blossom (Sakura)',
    largestRiver: 'Shinano River', highestMountain: 'Mount Fuji (3,776 m)',
    climateType: 'Temperate, Oceanic', foundingYear: '660 BC (Traditional)',
    freedomFrom: 'N/A', literacyRank: '1st (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Japanese',
  },
  DEU: {
    largestCity: 'Berlin', officialLanguage: 'German',
    gdp: '$4.59 Trillion', gdpPerCapita: '$54,300', nativeName: 'Deutschland',
    drivingSide: 'Right', majorReligions: 'Christianity (50%), Unaffiliated (44%), Islam (5%)',
    nationalMotto: 'Einigkeit und Recht und Freiheit (Unity and Justice and Freedom)',
    nationalAnimal: 'Federal Eagle', nationalFlower: 'Cornflower',
    largestRiver: 'Rhine River', highestMountain: 'Zugspitze (2,962 m)',
    climateType: 'Temperate, Marine', foundingYear: '1871 (Unification)',
    freedomFrom: 'N/A', literacyRank: '20th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'German',
  },
  GBR: {
    largestCity: 'London', officialLanguage: 'English',
    gdp: '$3.50 Trillion', gdpPerCapita: '$51,200', nativeName: 'United Kingdom',
    drivingSide: 'Left', majorReligions: 'Christianity (46.2%), Unaffiliated (37.2%), Islam (6.5%)',
    nationalMotto: 'Dieu et mon droit (God and my right)', nationalAnimal: 'Barbary Lion', nationalFlower: 'Tudor Rose',
    largestRiver: 'River Severn', highestMountain: 'Ben Nevis (1,345 m)',
    climateType: 'Temperate, Oceanic', foundingYear: '1707 (Union of Parliaments)',
    freedomFrom: 'N/A', literacyRank: '22nd (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'British',
  },
  FRA: {
    largestCity: 'Paris', officialLanguage: 'French',
    gdp: '$3.13 Trillion', gdpPerCapita: '$47,400', nativeName: 'France',
    drivingSide: 'Right', majorReligions: 'Christianity (50%), Unaffiliated (33%), Islam (4%)',
    nationalMotto: 'Liberté, égalité, fraternité (Liberty, Equality, Fraternity)',
    nationalAnimal: 'Gallic Rooster', nationalFlower: 'Iris',
    largestRiver: 'Loire River', highestMountain: 'Mont Blanc (4,808 m)',
    climateType: 'Temperate, Oceanic, Mediterranean', foundingYear: '843 (Treaty of Verdun)',
    freedomFrom: 'N/A', literacyRank: '24th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'French',
  },
  BRA: {
    largestCity: 'São Paulo', officialLanguage: 'Portuguese',
    gdp: '$2.33 Trillion', gdpPerCapita: '$11,300', nativeName: 'Brasil',
    drivingSide: 'Right', majorReligions: 'Christianity (88.8%), Spiritism (2.2%)',
    nationalMotto: 'Ordem e Progresso (Order and Progress)', nationalAnimal: 'Rufous-bellied Thrush', nationalFlower: 'Ipê-amarelo',
    largestRiver: 'Amazon River', highestMountain: 'Pico da Neblina (2,995 m)',
    climateType: 'Tropical, Semiarid, Equatorial, Temperate', foundingYear: '1822',
    freedomFrom: 'Kingdom of Portugal', literacyRank: '95th (94.3% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Brazilian',
  },
  RUS: {
    largestCity: 'Moscow', officialLanguage: 'Russian',
    gdp: '$2.05 Trillion', gdpPerCapita: '$14,300', nativeName: 'Россия (Rossiya)',
    drivingSide: 'Right', majorReligions: 'Russian Orthodoxy (75%), Islam (5%), Others (20%)',
    nationalMotto: 'N/A', nationalAnimal: 'Russian Bear', nationalFlower: 'Chamomile',
    largestRiver: 'Lena River', highestMountain: 'Mount Elbrus (5,642 m)',
    climateType: 'Subarctic, Humid Continental, Polar', foundingYear: '862 (Traditional)',
    freedomFrom: 'Mongol Khanate (1480)', literacyRank: '15th (99.7% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Russian',
  },
  CHN: {
    largestCity: 'Shanghai', officialLanguage: 'Standard Mandarin',
    gdp: '$18.53 Trillion', gdpPerCapita: '$13,100', nativeName: '中国 (Zhōngguó)',
    drivingSide: 'Right', majorReligions: 'Buddhist/Taoist (80%), Christian (3%-4%), Muslim (1%-2%)',
    nationalMotto: 'N/A', nationalAnimal: 'Giant Panda', nationalFlower: 'Peony',
    largestRiver: 'Yangtze River', highestMountain: 'Mount Everest (8,848 m)',
    climateType: 'Subtropical, Monsoonal, Arid, Continental', foundingYear: '221 BC (Qin Unification)',
    freedomFrom: 'N/A', literacyRank: '80th (97.2% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Chinese',
  },
  CAN: {
    largestCity: 'Toronto', officialLanguage: 'English & French',
    gdp: '$2.24 Trillion', gdpPerCapita: '$54,900', nativeName: 'Canada',
    drivingSide: 'Right', majorReligions: 'Christianity (53.3%), Unaffiliated (34.6%), Islam (4.9%)',
    nationalMotto: 'A Mari usque ad Mare (From sea to sea)', nationalAnimal: 'North American Beaver', nationalFlower: 'Maple Leaf',
    largestRiver: 'Mackenzie River', highestMountain: 'Mount Logan (5,959 m)',
    climateType: 'Subarctic, Continental, Polar', foundingYear: '1867',
    freedomFrom: 'United Kingdom', literacyRank: '18th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Canadian',
  },
  AUS: {
    largestCity: 'Sydney', officialLanguage: 'English (de facto)',
    gdp: '$1.79 Trillion', gdpPerCapita: '$65,900', nativeName: 'Australia',
    drivingSide: 'Left', majorReligions: 'Christianity (43.9%), Unaffiliated (38.9%), Islam (3.2%)',
    nationalMotto: 'N/A', nationalAnimal: 'Red Kangaroo', nationalFlower: 'Golden Wattle',
    largestRiver: 'Murray River', highestMountain: 'Mount Kosciuszko (2,228 m)',
    climateType: 'Arid, Semi-arid, Temperate, Tropical', foundingYear: '1901',
    freedomFrom: 'United Kingdom', literacyRank: '21st (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Australian',
  },
  ZAF: {
    largestCity: 'Johannesburg', officialLanguage: '12 Official Languages',
    gdp: '$373 Billion', gdpPerCapita: '$6,100', nativeName: 'South Africa',
    drivingSide: 'Left', majorReligions: 'Christianity (86%), Ancestral/Traditional (5%)',
    nationalMotto: 'ǃke eː ǀxarra ǁke (Diverse people unite)', nationalAnimal: 'Springbok', nationalFlower: 'King Protea',
    largestRiver: 'Orange River', highestMountain: 'Mafadi (3,450 m)',
    climateType: 'Subtropical, Semi-arid, Temperate', foundingYear: '1910',
    freedomFrom: 'United Kingdom', literacyRank: '115th (87% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'South African',
  },
  EGY: {
    largestCity: 'Cairo', officialLanguage: 'Arabic',
    gdp: '$395 Billion', gdpPerCapita: '$3,700', nativeName: 'مصر (Miṣr)',
    drivingSide: 'Right', majorReligions: 'Islam (90%), Christianity (10%)',
    nationalMotto: 'N/A', nationalAnimal: 'Steppe Eagle', nationalFlower: 'Egyptian Lotus',
    largestRiver: 'Nile River', highestMountain: 'Mount Catherine (2,629 m)',
    climateType: 'Desert, Hot Arid, Mediterranean', foundingYear: '3100 BC (First Dynasty)',
    freedomFrom: 'United Kingdom', literacyRank: '140th (71.2% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Egyptian',
  },
  MEX: {
    largestCity: 'Mexico City', officialLanguage: 'Spanish',
    gdp: '$1.47 Trillion', gdpPerCapita: '$11,400', nativeName: 'México',
    drivingSide: 'Right', majorReligions: 'Christianity (87.7%), Unaffiliated (4.7%)',
    nationalMotto: 'N/A', nationalAnimal: 'Golden Eagle', nationalFlower: 'Dahlia',
    largestRiver: 'Río Bravo (Rio Grande)', highestMountain: 'Pico de Orizaba (5,636 m)',
    climateType: 'Tropical, Arid, Temperate', foundingYear: '1810',
    freedomFrom: 'Spain', literacyRank: '98th (95.4% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Mexican',
  },
  ARG: {
    largestCity: 'Buenos Aires', officialLanguage: 'Spanish',
    gdp: '$640 Billion', gdpPerCapita: '$13,800', nativeName: 'Argentina',
    drivingSide: 'Right', majorReligions: 'Christianity (79.2%), Unaffiliated (18.9%)',
    nationalMotto: 'En Unión y Libertad (In Unity and Freedom)', nationalAnimal: 'Rufous Hornero', nationalFlower: 'Ceibo',
    largestRiver: 'Paraná River', highestMountain: 'Aconcagua (6,961 m)',
    climateType: 'Temperate, Arid, Subtropical', foundingYear: '1816',
    freedomFrom: 'Spain', literacyRank: '58th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Argentine',
  },
  NGA: {
    largestCity: 'Lagos', officialLanguage: 'English',
    gdp: '$477 Billion', gdpPerCapita: '$2,200', nativeName: 'Nigeria',
    drivingSide: 'Right', majorReligions: 'Islam (53.5%), Christianity (45.9%)',
    nationalMotto: 'Unity and Faith, Peace and Progress', nationalAnimal: 'Eagle', nationalFlower: 'Costus Spectabilis',
    largestRiver: 'Niger River', highestMountain: 'Chappal Waddi (2,419 m)',
    climateType: 'Tropical, Equatorial, Semi-arid', foundingYear: '1960',
    freedomFrom: 'United Kingdom', literacyRank: '159th (62% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Nigerian',
  },
  KOR: {
    largestCity: 'Seoul', officialLanguage: 'Korean',
    gdp: '$1.71 Trillion', gdpPerCapita: '$33,200', nativeName: '대한민국 (Daehan Minguk)',
    drivingSide: 'Right', majorReligions: 'Unaffiliated (56.1%), Christianity (27.6%), Buddhism (15.5%)',
    nationalMotto: 'Hongik Ingan (Broadly benefit humanity)', nationalAnimal: 'Siberian Tiger', nationalFlower: 'Rose of Sharon',
    largestRiver: 'Nakdong River', highestMountain: 'Hallasan (1,947 m)',
    climateType: 'Temperate, Continental, Monsoon', foundingYear: '668 AD (Unified Silla)',
    freedomFrom: 'Japan (1945)', literacyRank: '5th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Korean',
  },
  SAU: {
    largestCity: 'Riyadh', officialLanguage: 'Arabic',
    gdp: '$1.10 Trillion', gdpPerCapita: '$30,400', nativeName: 'المملكة العربية السعودية',
    drivingSide: 'Right', majorReligions: 'Islam (100%)',
    nationalMotto: 'N/A', nationalAnimal: 'Arabian Camel', nationalFlower: 'Arabian Coffee',
    largestRiver: 'N/A (no perennial rivers)', highestMountain: 'Jabal Sawda (3,002 m)',
    climateType: 'Hot Desert, Semi-arid', foundingYear: '1932',
    freedomFrom: 'Ottoman Empire', literacyRank: '86th (97.7% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Saudi',
  },
  TUR: {
    largestCity: 'Istanbul', officialLanguage: 'Turkish',
    gdp: '$1.15 Trillion', gdpPerCapita: '$13,200', nativeName: 'Türkiye',
    drivingSide: 'Right', majorReligions: 'Islam (99.8%)',
    nationalMotto: 'Yurtta Sulh, Cihanda Sulh (Peace at Home, Peace in the World)',
    nationalAnimal: 'Grey Wolf', nationalFlower: 'Tulip',
    largestRiver: 'Kızılırmak River', highestMountain: 'Mount Ararat (5,137 m)',
    climateType: 'Mediterranean, Continental, Semi-arid', foundingYear: '1923',
    freedomFrom: 'Ottoman Empire', literacyRank: '73rd (98.3% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Turkish',
  },
  IDN: {
    largestCity: 'Jakarta', officialLanguage: 'Indonesian',
    gdp: '$1.37 Trillion', gdpPerCapita: '$4,900', nativeName: 'Indonesia',
    drivingSide: 'Left', majorReligions: 'Islam (86.7%), Christianity (10.7%), Hinduism (1.7%)',
    nationalMotto: 'Bhinneka Tunggal Ika (Unity in Diversity)', nationalAnimal: 'Komodo Dragon', nationalFlower: 'Jasmine',
    largestRiver: 'Kapuas River', highestMountain: 'Puncak Jaya (4,884 m)',
    climateType: 'Tropical, Equatorial', foundingYear: '1945',
    freedomFrom: 'Netherlands', literacyRank: '107th (96% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Indonesian',
  },
  PAK: {
    largestCity: 'Karachi', officialLanguage: 'Urdu & English',
    gdp: '$347 Billion', gdpPerCapita: '$1,500', nativeName: 'پاکستان',
    drivingSide: 'Left', majorReligions: 'Islam (96.5%), Hinduism (2.1%), Christianity (1.3%)',
    nationalMotto: 'Iman, Ittehad, Nazm (Faith, Unity, Discipline)', nationalAnimal: 'Markhor', nationalFlower: 'Jasmine',
    largestRiver: 'Indus River', highestMountain: 'K2 (8,611 m)',
    climateType: 'Tropical, Semi-arid, Continental', foundingYear: '1947',
    freedomFrom: 'United Kingdom', literacyRank: '180th (58% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Pakistani',
  },
  ITA: {
    largestCity: 'Rome', officialLanguage: 'Italian',
    gdp: '$2.25 Trillion', gdpPerCapita: '$38,200', nativeName: 'Italia',
    drivingSide: 'Right', majorReligions: 'Christianity (83.3%), Unaffiliated (12.4%)',
    nationalMotto: 'N/A', nationalAnimal: 'Italian Wolf', nationalFlower: 'Rose',
    largestRiver: 'Po River', highestMountain: 'Mont Blanc (4,808 m)',
    climateType: 'Mediterranean, Continental, Alpine', foundingYear: '1861 (Unification)',
    freedomFrom: 'N/A', literacyRank: '19th (99% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Italian',
  },
  ESP: {
    largestCity: 'Madrid', officialLanguage: 'Spanish',
    gdp: '$1.65 Trillion', gdpPerCapita: '$34,300', nativeName: 'España',
    drivingSide: 'Right', majorReligions: 'Christianity (67.8%), Unaffiliated (28%)',
    nationalMotto: 'Plus Ultra (Further Beyond)', nationalAnimal: 'Bull', nationalFlower: 'Carnation',
    largestRiver: 'Tagus River', highestMountain: 'Teide (3,715 m)',
    climateType: 'Mediterranean, Semi-arid, Oceanic', foundingYear: '1469 (Crown of Castile)',
    freedomFrom: 'N/A', literacyRank: '27th (98.6% literacy rate)',
    footballPlayingNation: 'Yes', demonym: 'Spanish',
  },
};

// ─── Helper functions ──────────────────────────────────────────────────────────
const LEFT_DRIVING = [
  'GBR','IRL','AUS','NZL','JPN','IND','ZAF','IDN','THA','MYS','SGP','PAK','BGD',
  'NPL','LKA','KEN','UGA','TZA','ZMB','ZWE','NAM','BWA','LSO','SWZ','SUR','GUY',
  'JAM','BHS','BRB','CYP','MLT',
];

function getDrivingSide(country: Country): string {
  const code = country.cca3;
  if (EXTRA_DATA[code]?.drivingSide) return EXTRA_DATA[code].drivingSide;
  return LEFT_DRIVING.includes(code) ? 'Left' : 'Right';
}

function getCallingCode(country: Country): string {
  if (country.callingCodes && country.callingCodes.length > 0) return country.callingCodes[0];
  const any = country as any;
  if (any.idd?.root) return any.idd.root + (any.idd.suffixes?.[0] || '');
  return 'N/A';
}

function getNativeName(country: Country): string {
  const nativeObj = (country.name as any)?.native || (country.name as any)?.nativeName;
  if (nativeObj) {
    const keys = Object.keys(nativeObj);
    if (keys.length > 0) return nativeObj[keys[0]]?.common || nativeObj[keys[0]]?.official || 'N/A';
  }
  return EXTRA_DATA[country.cca3]?.nativeName || 'N/A';
}

function getFootball(country: Country): string {
  const code = country.cca3;
  if (EXTRA_DATA[code]?.footballPlayingNation) return EXTRA_DATA[code].footballPlayingNation;
  return 'Yes';
}

// ─── Field group definitions ────────────────────────────────────────────────────
interface FieldGroup {
  title: string;
  icon: string;
  color: string;
  fields: { label: string; value: string | React.ReactNode }[];
}

// ─── Chip / Badge sub-component ─────────────────────────────────────────────────
function Chip({ text }: { text: string }) {
  return (
    <span className="inline-block px-2 py-0.5 rounded-full bg-white/5 border border-outline-variant/20 text-[11px] font-medium text-on-surface-variant mr-1 mb-1">
      {text}
    </span>
  );
}

// ─── Single field row ────────────────────────────────────────────────────────────
function FieldRow({ label, value }: { label: string; value: string | React.ReactNode }) {
  const isEmpty =
    value === null ||
    value === undefined ||
    value === 'N/A' ||
    value === '' ||
    value === 'undefined';

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-outline-variant/10 last:border-0 group hover:bg-white/[0.02] transition-colors rounded-lg px-1">
      <span className="font-data-label text-[10px] uppercase tracking-wider text-on-surface-variant w-[130px] shrink-0 pt-0.5 leading-tight">
        {label}
      </span>
      <span className="font-body-md text-xs text-on-surface font-medium flex-1 break-words">
        {isEmpty ? <span className="text-outline italic text-[11px]">Not available</span> : value}
      </span>
    </div>
  );
}

// ─── Section card ────────────────────────────────────────────────────────────────
function SectionCard({ group }: { group: FieldGroup }) {
  return (
    <div className="glass-panel rounded-xl overflow-hidden">
      {/* Card header */}
      <div className={`px-4 py-3 flex items-center gap-2 border-b border-outline-variant/20 bg-gradient-to-r ${group.color}`}>
        <span className="material-symbols-outlined text-base">{group.icon}</span>
        <span className="font-data-label text-[11px] uppercase tracking-widest font-semibold">{group.title}</span>
      </div>
      {/* Fields */}
      <div className="px-4 py-1">
        {group.fields.map((f, i) => (
          <FieldRow key={i} label={f.label} value={f.value} />
        ))}
      </div>
    </div>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────────
interface CountryInfoPanelProps {
  selectedCountry: Country | null;
  onClose: () => void;
}

// ─── Main Component ───────────────────────────────────────────────────────────────
export default function CountryInfoPanel({ selectedCountry, onClose }: CountryInfoPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Scroll into view when country changes
  useEffect(() => {
    if (selectedCountry && panelRef.current) {
      setTimeout(() => {
        panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [selectedCountry?.cca3]);

  if (!selectedCountry) return null;

  const extra = EXTRA_DATA[selectedCountry.cca3];

  // ── Build all field groups ──────────────────────────────────────────────────
  const flagUrl =
    selectedCountry.flags?.png ||
    `https://flagcdn.com/w320/${selectedCountry.cca2?.toLowerCase() || ''}.png`;

  const flagSvgUrl =
    selectedCountry.flags?.svg ||
    selectedCountry.flags?.png ||
    `https://flagcdn.com/svg/${selectedCountry.cca2?.toLowerCase() || ''}.svg`;

  const density =
    selectedCountry.area > 0
      ? `${Math.round(selectedCountry.population / selectedCountry.area).toLocaleString()} /km²`
      : 'N/A';

  const groups: FieldGroup[] = [
    {
      title: 'Identity',
      icon: 'flag',
      color: 'from-primary/10 to-transparent text-primary',
      fields: [
        { label: 'Country Name', value: selectedCountry.name.common },
        { label: 'Official Name', value: selectedCountry.name.official },
        { label: 'Native Name', value: getNativeName(selectedCountry) },
        { label: 'Demonym', value: selectedCountry.demonyms?.eng?.m || extra?.demonym || 'N/A' },
        { label: 'Country Code', value: selectedCountry.cca2 },
        { label: 'ISO Code', value: selectedCountry.cca3 },
      ],
    },
    {
      title: 'Geography',
      icon: 'public',
      color: 'from-tertiary/10 to-transparent text-tertiary',
      fields: [
        { label: 'Continent', value: selectedCountry.region },
        { label: 'Capital City', value: selectedCountry.capital?.join(', ') || 'N/A' },
        { label: 'Largest City', value: extra?.largestCity || 'N/A' },
        { label: 'Land Area', value: selectedCountry.area ? `${selectedCountry.area.toLocaleString()} km²` : 'N/A' },
        { label: 'Largest River', value: extra?.largestRiver || 'N/A' },
        { label: 'Highest Mountain', value: extra?.highestMountain || 'N/A' },
        { label: 'Climate Type', value: extra?.climateType || 'N/A' },
      ],
    },
    {
      title: 'Demographics',
      icon: 'groups',
      color: 'from-secondary/10 to-transparent text-secondary',
      fields: [
        { label: 'Population', value: selectedCountry.population ? selectedCountry.population.toLocaleString() : 'N/A' },
        { label: 'Population Density', value: density },
        { label: 'Official Language', value: extra?.officialLanguage || (selectedCountry.languages ? Object.values(selectedCountry.languages)[0] : 'N/A') },
        {
          label: 'Common Languages',
          value: selectedCountry.languages
            ? Object.values(selectedCountry.languages).map((l) => <Chip key={l} text={l} />)
            : 'N/A',
        },
        { label: 'Major Religions', value: extra?.majorReligions || 'N/A' },
      ],
    },
    {
      title: 'Economy',
      icon: 'payments',
      color: 'from-yellow-400/10 to-transparent text-yellow-400',
      fields: [
        { label: 'GDP', value: extra?.gdp || 'N/A' },
        { label: 'GDP Per Capita', value: extra?.gdpPerCapita || 'N/A' },
        { label: 'Currency', value: selectedCountry.currencies ? Object.values(selectedCountry.currencies)[0]?.name : 'N/A' },
        { label: 'Currency Symbol', value: selectedCountry.currencies ? Object.values(selectedCountry.currencies)[0]?.symbol : 'N/A' },
      ],
    },
    {
      title: 'National Symbols',
      icon: 'auto_awesome',
      color: 'from-pink-400/10 to-transparent text-pink-400',
      fields: [
        { label: 'National Motto', value: extra?.nationalMotto || 'N/A' },
        { label: 'National Animal', value: extra?.nationalAnimal || 'N/A' },
        { label: 'National Flower', value: extra?.nationalFlower || 'N/A' },
      ],
    },
    {
      title: 'History & Politics',
      icon: 'history_edu',
      color: 'from-orange-400/10 to-transparent text-orange-400',
      fields: [
        { label: 'Founding Year', value: extra?.foundingYear || 'N/A' },
        { label: 'Freedom From', value: extra?.freedomFrom || 'N/A' },
        { label: 'Literacy Rank', value: extra?.literacyRank || 'N/A' },
        { label: 'Football Playing Nation', value: getFootball(selectedCountry) },
      ],
    },
    {
      title: 'Infrastructure & Access',
      icon: 'settings',
      color: 'from-outline/20 to-transparent text-on-surface-variant',
      fields: [
        { label: 'Internet Domain', value: selectedCountry.tld?.join(', ') || 'N/A' },
        { label: 'Driving Side', value: getDrivingSide(selectedCountry) },
        { label: 'Calling Code', value: getCallingCode(selectedCountry) },
      ],
    },
  ];

  return (
    <div
      ref={panelRef}
      className="w-full animate-in"
      style={{ animation: 'countryPanelIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
    >
      <style>{`
        @keyframes countryPanelIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes flagReveal {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>

      {/* ── Panel Header ─────────────────────────────────────────────────────── */}
      <div className="glass-panel rounded-2xl p-6 mb-6 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Flag */}
          <div
            className="shrink-0"
            style={{ animation: 'flagReveal 0.5s ease forwards' }}
          >
            <img
              src={flagUrl}
              alt={`${selectedCountry.name.common} flag`}
              className="w-24 h-16 sm:w-32 sm:h-20 object-cover rounded-xl border border-outline-variant/30 shadow-xl"
              onError={(e) => { (e.target as HTMLImageElement).src = flagSvgUrl; }}
            />
          </div>

          {/* Name block */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-4xl leading-none" role="img" aria-label="flag emoji">
                {selectedCountry.flag || ''}
              </span>
              <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface leading-tight truncate">
                {selectedCountry.name.common}
              </h2>
            </div>
            <p className="mt-1 text-sm text-on-surface-variant font-body-md">
              {selectedCountry.name.official}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-data-label uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">public</span>
                {selectedCountry.region}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[11px] font-data-label uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">location_city</span>
                {selectedCountry.capital?.[0] || 'N/A'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/30 text-on-surface-variant text-[11px] font-data-label uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">tag</span>
                {selectedCountry.cca3}
              </span>
            </div>
          </div>

          {/* Official flag & close */}
          <div className="flex flex-col items-end gap-4 shrink-0">
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/5 border border-outline-variant/30 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-primary transition-all active:scale-95"
              aria-label="Close country info"
            >
              <span className="material-symbols-outlined text-sm">close</span>
              Close
            </button>
            <div className="hidden sm:block">
              <p className="font-data-label text-[9px] text-on-surface-variant uppercase tracking-widest mb-1.5 text-right">Official Flag</p>
              <img
                src={flagSvgUrl}
                alt={`${selectedCountry.name.common} official flag`}
                className="w-24 h-auto max-h-16 object-contain border border-outline-variant/20 rounded-lg shadow-md bg-surface-container/50"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Section cards grid ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {groups.map((group) => (
          <SectionCard key={group.title} group={group} />
        ))}
      </div>

      {/* ── Bottom flag showcase ─────────────────────────────────────────────── */}
      <div className="mt-4 glass-panel rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5">
        <div className="flex items-center gap-4">
          <img
            src={flagSvgUrl}
            alt={`${selectedCountry.name.common} official flag full`}
            className="w-40 h-auto max-h-24 object-contain border border-outline-variant/20 rounded-lg shadow-lg bg-surface-container/50"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        </div>
        <div className="flex-1">
          <p className="font-data-label text-[10px] uppercase tracking-widest text-secondary mb-1">Official Flag Image</p>
          <p className="font-body-md text-sm text-on-surface font-semibold">{selectedCountry.name.common}</p>
          <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">{selectedCountry.name.official}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-2xl">{selectedCountry.flag || ''}</span>
            <span className="font-data-label text-[10px] text-outline uppercase tracking-wider">Flag Emoji</span>
          </div>
        </div>
        {/* Key stats strip */}
        <div className="flex gap-4 shrink-0 flex-wrap justify-center sm:justify-end">
          <div className="text-center">
            <p className="font-data-value text-lg font-bold text-primary">
              {selectedCountry.population >= 1e9
                ? `${(selectedCountry.population / 1e9).toFixed(2)}B`
                : selectedCountry.population >= 1e6
                ? `${(selectedCountry.population / 1e6).toFixed(1)}M`
                : selectedCountry.population.toLocaleString()}
            </p>
            <p className="font-data-label text-[9px] text-on-surface-variant uppercase tracking-wider">Population</p>
          </div>
          <div className="text-center">
            <p className="font-data-value text-lg font-bold text-tertiary">
              {selectedCountry.area >= 1e6
                ? `${(selectedCountry.area / 1e6).toFixed(2)}M`
                : selectedCountry.area >= 1e3
                ? `${(selectedCountry.area / 1e3).toFixed(1)}K`
                : selectedCountry.area.toLocaleString()} km²
            </p>
            <p className="font-data-label text-[9px] text-on-surface-variant uppercase tracking-wider">Land Area</p>
          </div>
          <div className="text-center">
            <p className="font-data-value text-lg font-bold text-secondary">{extra?.gdp || 'N/A'}</p>
            <p className="font-data-label text-[9px] text-on-surface-variant uppercase tracking-wider">GDP</p>
          </div>
        </div>
      </div>
    </div>
  );
}
