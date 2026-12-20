import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF7F2",
        ink: "#4B382D",
        mute: "#81766B",
        line: "#E9DFD2",
        violet: "#A67C52",
        coral: "#C49A6C",
        aqua: "#8B9B83",
        lilac: "#F0E9DF",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
