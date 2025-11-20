import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          50: "#f4f5ff",
          100: "#e4e7ff",
          200: "#c3c6ff",
          300: "#9fa3ff",
          400: "#7b7fff",
          500: "#595cff",
          600: "#3c3ee6",
          700: "#2d2eb4",
          800: "#1e1f82",
          900: "#11124f"
        }
      },
      fontFamily: {
        sans: ["Inter", "var(--font-sans)", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "var(--font-display)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 50px -15px rgba(89, 92, 255, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
