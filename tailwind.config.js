import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "background": "#111415",
        "on-primary-container": "#7293b6",
        "secondary-fixed-dim": "#ebc078",
        "surface-container-high": "#282a2b",
        "on-primary-fixed-variant": "#274969",
        "tertiary-container": "#002f2b",
        "surface-container-low": "#191c1d",
        "surface": "#111415",
        "on-tertiary-fixed": "#00201d",
        "surface-dim": "#111415",
        "on-error": "#690005",
        "on-error-container": "#ffdad6",
        "secondary": "#ebc078",
        "error-container": "#93000a",
        "tertiary-fixed-dim": "#71d7cd",
        "on-secondary-fixed": "#271900",
        "surface-container-lowest": "#0c0f10",
        "surface-container": "#1d2021",
        "tertiary": "#71d7cd",
        "primary-container": "#002b49",
        "on-secondary-fixed-variant": "#5f4103",
        "secondary-fixed": "#ffdeab",
        "surface-container-highest": "#323536",
        "on-primary-fixed": "#001d34",
        "inverse-surface": "#e1e3e4",
        "on-tertiary": "#003733",
        "on-tertiary-fixed-variant": "#00504a",
        "error": "#ffb4ab",
        "surface-bright": "#373a3b",
        "outline-variant": "#42474d",
        "primary-fixed": "#cfe5ff",
        "surface-variant": "#323536",
        "surface-tint": "#a8caef",
        "inverse-on-surface": "#2e3132",
        "primary-fixed-dim": "#a8caef",
        "on-background": "#e1e3e4",
        "inverse-primary": "#406182",
        "primary": "#a8caef",
        "outline": "#8d9198",
        "on-surface-variant": "#c3c7ce",
        "secondary-container": "#5f4103",
        "on-secondary": "#422c00",
        "on-tertiary-container": "#31a096",
        "tertiary-fixed": "#8ef4e9",
        "on-primary": "#0b3351",
        "on-secondary-container": "#d9af69",
        "on-surface": "#e1e3e4"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "20px",
        "gutter": "24px",
        "margin-desktop": "64px",
        "unit": "4px",
        "container-max": "1440px"
      },
      fontFamily: {
        "display-lg": ["Playfair Display", "serif"],
        "body-md": ["Inter", "sans-serif"],
        "display-lg-mobile": ["Playfair Display", "serif"],
        "body-lg": ["Inter", "sans-serif"],
        "headline-md": ["Playfair Display", "serif"],
        "data-value": ["JetBrains Mono", "monospace"],
        "body-sm": ["Inter", "sans-serif"],
        "data-label": ["JetBrains Mono", "monospace"],
        "headline-sm": ["Playfair Display", "serif"]
      },
      fontSize: {
        "display-lg": ["64px", { "lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "display-lg-mobile": ["40px", { "lineHeight": "48px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
        "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
        "data-value": ["14px", { "lineHeight": "18px", "fontWeight": "600" }],
        "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
        "data-label": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "500" }],
        "headline-sm": ["24px", { "lineHeight": "32px", "fontWeight": "600" }]
      }
    },
  },
  plugins: [
    daisyui
  ],
  daisyui: {
    themes: ["dark"], // Default to dark theme matching cinematic cartography
  }
}
