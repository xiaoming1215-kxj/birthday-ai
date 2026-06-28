import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: {
          blue: "#0a0a1a",
          navy: "#1a1a2e",
        },
        soft: {
          blue: "#16213e",
          cream: "#f5f0e8",
          gray: "#d1d5db",
        },
        gold: {
          light: "#e8d5a3",
          DEFAULT: "#c9a96e",
          dark: "#a68b4e",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        handwriting: [
          '"Caveat"',
          '"Brush Script MT"',
          "cursive",
          "serif",
        ],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "gentle-pulse": "gentle-pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "gentle-pulse": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
