/**
 * Legacy Tailwind config — Tailwind v4 runtime tokens live in
 * `src/styles/index.css` `@theme inline` and `src/lib/design/*`.
 * Keep values here in sync; do not invent new ones.
 * Note: `--font-chakra-petch` is unused (Glory is the live sans via @theme).
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#04E885",
        purple: "#4c29cf",
        yellow: "#FBB040",
      },
      fontFamily: {
        sans: ["var(--font-chakra-petch)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-merriweather)", "ui-serif", "Georgia", "serif"],
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      keyframes: {
        "iso-ring-spin": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "iso-ring-spin": "iso-ring-spin 24s linear infinite",
      },
    },
  },
  plugins: [],
};
