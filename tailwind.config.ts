import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#f1ebe4", 2: "#e8e0d6", 3: "#f8f4ee" },
        ink: { DEFAULT: "#14201a", 2: "#4a5650" },
        forest: { DEFAULT: "#1f3a2c", 2: "#16291f" },
        moss: "#4e6b53",
        mist: "#c9d3cb",
        line: "#d6cdc1",
        danger: "#a63d2a",
      },
      fontFamily: { sans: ["var(--font-inter-tight)", "system-ui", "sans-serif"] },
      transitionTimingFunction: { out: "cubic-bezier(.22,.8,.3,1)" },
      letterSpacing: { brand: ".22em" },
    },
  },
  plugins: [],
};
export default config;
