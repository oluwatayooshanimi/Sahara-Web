import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10241f",
        forest: "#183b32",
        moss: "#4d6a5d",
        cream: "#f4f0e7",
        sand: "#e7dfd0",
        ember: "#e15d33",
        sun: "#f4a94e",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 36, 31, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
