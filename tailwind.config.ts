import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151917",
        leaf: "#2f7d5a",
        mint: "#dff3e7",
        skyglass: "#dbeafe",
        flame: "#f9734b",
        violetpulse: "#7c3aed",
      },
      boxShadow: {
        panel: "0 22px 70px rgba(20, 38, 31, 0.12)",
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
