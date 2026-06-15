import type { Country } from '../types';

// Fallback dataset in case the REST Countries API is offline or slow
export const FALLBACK_COUNTRIES: Country[] = [
  {
    name: { common: "Japan", official: "Japan" },
    cca2: "JP",
    cca3: "JPN",
    capital: ["Tokyo"],
    region: "Asia",
    subregion: "Eastern Asia",
    languages: { jpn: "Japanese" },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    population: 125836021,
    area: 377975,
    timezones: ["UTC+09:00"],
    flags: {
      png: "https://flagcdn.com/w320/jp.png",
      svg: "https://flagcdn.com/svg/jp.svg"
    },
    latlng: [36.0, 138.0]
  },
  {
    name: { common: "Germany", official: "Federal Republic of Germany" },
    cca2: "DE",
    cca3: "DEU",
    capital: ["Berlin"],
    region: "Europe",
    subregion: "Western Europe",
    languages: { deu: "German" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    population: 83240525,
    area: 357114,
    timezones: ["UTC+01:00"],
    flags: {
      png: "https://flagcdn.com/w320/de.png",
      svg: "https://flagcdn.com/svg/de.svg"
    },
    latlng: [51.0, 9.0],
    borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"]
  },
  {
    name: { common: "United States", official: "United States of America" },
    cca2: "US",
    cca3: "USA",
    capital: ["Washington, D.C."],
    region: "Americas",
    subregion: "North America",
    languages: { eng: "English" },
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    population: 331002651,
    area: 9833517,
    timezones: ["UTC-05:00", "UTC-06:00", "UTC-07:00", "UTC-08:00"],
    flags: {
      png: "https://flagcdn.com/w320/us.png",
      svg: "https://flagcdn.com/svg/us.svg"
    },
    latlng: [38.0, -97.0],
    borders: ["CAN", "MEX"]
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil" },
    cca2: "BR",
    cca3: "BRA",
    capital: ["Brasília"],
    region: "Americas",
    subregion: "South America",
    languages: { por: "Portuguese" },
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    population: 212559417,
    area: 8515767,
    timezones: ["UTC-03:00"],
    flags: {
      png: "https://flagcdn.com/w320/br.png",
      svg: "https://flagcdn.com/svg/br.svg"
    },
    latlng: [-10.0, -55.0],
    borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"]
  },
  {
    name: { common: "India", official: "Republic of India" },
    cca2: "IN",
    cca3: "IND",
    capital: ["New Delhi"],
    region: "Asia",
    subregion: "Southern Asia",
    languages: { eng: "English", hin: "Hindi" },
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } },
    population: 1380004385,
    area: 3287590,
    timezones: ["UTC+05:30"],
    flags: {
      png: "https://flagcdn.com/w320/in.png",
      svg: "https://flagcdn.com/svg/in.svg"
    },
    latlng: [20.0, 77.0],
    borders: ["BGD", "BTN", "CHN", "MMR", "NPL", "PAK"]
  },
  {
    name: { common: "Russia", official: "Russian Federation" },
    cca2: "RU",
    cca3: "RUS",
    capital: ["Moscow"],
    region: "Europe",
    subregion: "Eastern Europe",
    languages: { rus: "Russian" },
    currencies: { RUB: { name: "Russian ruble", symbol: "₽" } },
    population: 144104080,
    area: 17098242,
    timezones: ["UTC+03:00", "UTC+04:00", "UTC+05:00", "UTC+06:00", "UTC+07:00", "UTC+08:00", "UTC+09:00", "UTC+10:00", "UTC+11:00", "UTC+12:00"],
    flags: {
      png: "https://flagcdn.com/w320/ru.png",
      svg: "https://flagcdn.com/svg/ru.svg"
    },
    latlng: [60.0, 100.0],
    borders: ["AZE", "BLR", "CHN", "EST", "FIN", "GEO", "KAZ", "PRK", "LVA", "LTU", "MNG", "NOR", "POL", "UKR"]
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    cca2: "AU",
    cca3: "AUS",
    capital: ["Canberra"],
    region: "Oceania",
    subregion: "Australia and New Zealand",
    languages: { eng: "English" },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    population: 25687041,
    area: 7692024,
    timezones: ["UTC+08:00", "UTC+09:30", "UTC+10:00"],
    flags: {
      png: "https://flagcdn.com/w320/au.png",
      svg: "https://flagcdn.com/svg/au.svg"
    },
    latlng: [-27.0, 133.0]
  },
  {
    name: { common: "Canada", official: "Canada" },
    cca2: "CA",
    cca3: "CAN",
    capital: ["Ottawa"],
    region: "Americas",
    subregion: "North America",
    languages: { eng: "English", fra: "French" },
    currencies: { CAD: { name: "Canadian dollar", symbol: "$" } },
    population: 38005238,
    area: 9984670,
    timezones: ["UTC-03:30", "UTC-04:00", "UTC-05:00", "UTC-06:00", "UTC-07:00", "UTC-08:00"],
    flags: {
      png: "https://flagcdn.com/w320/ca.png",
      svg: "https://flagcdn.com/svg/ca.svg"
    },
    latlng: [60.0, -95.0],
    borders: ["USA"]
  },
  {
    name: { common: "China", official: "People's Republic of China" },
    cca2: "CN",
    cca3: "CHN",
    capital: ["Beijing"],
    region: "Asia",
    subregion: "Eastern Asia",
    languages: { cmn: "Mandarin" },
    currencies: { CNY: { name: "Chinese yuan", symbol: "¥" } },
    population: 1402112000,
    area: 9706961,
    timezones: ["UTC+08:00"],
    flags: {
      png: "https://flagcdn.com/w320/cn.png",
      svg: "https://flagcdn.com/svg/cn.svg"
    },
    latlng: [35.0, 105.0],
    borders: ["AFG", "BTN", "MMR", "HKG", "IND", "KAZ", "KGZ", "LAO", "MAC", "MNG", "NPL", "PRK", "PAK", "RUS", "TJK", "VNM"]
  },
  {
    name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" },
    cca2: "GB",
    cca3: "GBR",
    capital: ["London"],
    region: "Europe",
    subregion: "Northern Europe",
    languages: { eng: "English" },
    currencies: { GBP: { name: "British pound", symbol: "£" } },
    population: 67215293,
    area: 242900,
    timezones: ["UTC+00:00"],
    flags: {
      png: "https://flagcdn.com/w320/gb.png",
      svg: "https://flagcdn.com/svg/gb.svg"
    },
    latlng: [54.0, -2.0],
    borders: ["IRL"]
  },
  {
    name: { common: "France", official: "French Republic" },
    cca2: "FR",
    cca3: "FRA",
    capital: ["Paris"],
    region: "Europe",
    subregion: "Western Europe",
    languages: { fra: "French" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    population: 67391582,
    area: 551695,
    timezones: ["UTC+01:00"],
    flags: {
      png: "https://flagcdn.com/w320/fr.png",
      svg: "https://flagcdn.com/svg/fr.svg"
    },
    latlng: [46.0, 2.0],
    borders: ["AND", "BEL", "DEU", "ITA", "LUX", "MCCO", "ESP", "CHE"]
  },
  {
    name: { common: "South Africa", official: "Republic of South Africa" },
    cca2: "ZA",
    cca3: "ZAF",
    capital: ["Pretoria", "Bloemfontein", "Cape Town"],
    region: "Africa",
    subregion: "Southern Africa",
    languages: { eng: "English", afr: "Afrikaans", xho: "Xhosa", zul: "Zulu" },
    currencies: { ZAR: { name: "South African rand", symbol: "R" } },
    population: 59308690,
    area: 1221037,
    timezones: ["UTC+02:00"],
    flags: {
      png: "https://flagcdn.com/w320/za.png",
      svg: "https://flagcdn.com/svg/za.svg"
    },
    latlng: [-29.0, 24.0],
    borders: ["BWA", "LSO", "MOZ", "NAM", "SWZ", "ZWE"]
  },
  {
    name: { common: "Egypt", official: "Arab Republic of Egypt" },
    cca2: "EG",
    cca3: "EGY",
    capital: ["Cairo"],
    region: "Africa",
    subregion: "Northern Africa",
    languages: { ara: "Arabic" },
    currencies: { EGP: { name: "Egyptian pound", symbol: "E£" } },
    population: 102334403,
    area: 1002450,
    timezones: ["UTC+02:00"],
    flags: {
      png: "https://flagcdn.com/w320/eg.png",
      svg: "https://flagcdn.com/svg/eg.svg"
    },
    latlng: [27.0, 30.0],
    borders: ["ISR", "LBY", "SDN"]
  }
];

const API_URL = 'https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,subregion,languages,currencies,population,area,timezones,flags,latlng,borders';
const CACHE_KEY = 'world_explorer_countries_data_v6';

export async function fetchAllCountries(): Promise<Country[]> {
  // Try loading from localStorage first
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as Country[];
      if (parsed && parsed.length > 100) {
        const sanitized = parsed.map(c => ({
          ...c,
          flags: c.flags && c.flags.png ? c.flags : {
            png: `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`,
            svg: `https://flagcdn.com/svg/${c.cca2 ? c.cca2.toLowerCase() : ''}.svg`
          }
        }));
        console.log(`Loaded ${sanitized.length} countries from localStorage cache.`);
        return sanitized;
      }
    }
  } catch (e) {
    console.warn("Failed to read from localStorage cache:", e);
  }

  // Fetch from API
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json() as Country[];
    
    // Map data to ensure flags property exists
    const mapped = data.map(c => ({
      ...c,
      flags: c.flags && c.flags.png ? c.flags : {
        png: `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`,
        svg: `https://flagcdn.com/svg/${c.cca2 ? c.cca2.toLowerCase() : ''}.svg`
      }
    }));

    // Sort alphabetically by common name
    const sortedData = mapped.sort((a, b) => 
      a.name.common.localeCompare(b.name.common)
    );

    // Save to cache
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(sortedData));
    } catch (e) {
      console.warn("Failed to write to localStorage cache (quota limit?):", e);
    }

    return sortedData;
  } catch (error) {
    console.warn("Failed to fetch country data from live API, trying local database file:", error);
    try {
      const response = await fetch('/countries-data.json');
      if (!response.ok) {
        throw new Error(`Failed to load local JSON file: ${response.status}`);
      }
      const data = await response.json() as Country[];

      // Map data to ensure flags property exists
      const mapped = data.map(c => ({
        ...c,
        flags: c.flags && c.flags.png ? c.flags : {
          png: `https://flagcdn.com/w320/${c.cca2 ? c.cca2.toLowerCase() : ''}.png`,
          svg: `https://flagcdn.com/svg/${c.cca2 ? c.cca2.toLowerCase() : ''}.svg`
        }
      }));

      const sortedData = mapped.sort((a, b) => 
        a.name.common.localeCompare(b.name.common)
      );

      // Save to cache
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(sortedData));
      } catch (e) {
        console.warn("Failed to write local database to localStorage cache:", e);
      }

      return sortedData;
    } catch (localError) {
      console.error("Failed to load local countries database file too, using emergency fallback:", localError);
      return FALLBACK_COUNTRIES;
    }
  }
}
