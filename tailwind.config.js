/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        // Deep warm-charcoal base (not pure black — carries a little amber warmth)
        charcoal: {
          950: "#120E0B",
          900: "#1C1712",
          800: "#28211A",
          700: "#382F25",
          600: "#4A3F32",
        },
        // Light-mode base — warm cream, paired counterpart to charcoal-950
        cream: {
          50: "#FBF6EE",
          100: "#F5ECDF",
          200: "#EBDFCC",
          300: "#DCCBAF",
        },
        // Signal accents — the "voice" gradient: amber -> coral -> rose
        amber: {
          300: "#F8C36B",
          400: "#F2A93B",
          500: "#E2921F",
        },
        coral: {
          400: "#FF8A66",
          500: "#FF6B4A",
          600: "#E85436",
        },
        rose: {
          400: "#F4708F",
          500: "#F0466F",
          600: "#D22F58",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(242,169,59,0.12), 0 8px 30px -8px rgba(255,107,74,0.45)",
        "glow-lg": "0 0 0 1px rgba(242,169,59,0.16), 0 20px 60px -12px rgba(240,70,111,0.5)",
      },
      backgroundImage: {
        signal: "linear-gradient(115deg, #F2A93B 0%, #FF6B4A 50%, #F0466F 100%)",
        "signal-soft": "linear-gradient(115deg, rgba(242,169,59,0.16) 0%, rgba(255,107,74,0.14) 50%, rgba(240,70,111,0.16) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
