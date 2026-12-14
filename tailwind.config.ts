import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1F5C",
          dark: "#061440",
        },
        accent: "#C6D92B",
        text: "#1F2937",
        muted: "#6B7280",
        surface: "#F5F7FB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px rgba(10, 31, 92, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
