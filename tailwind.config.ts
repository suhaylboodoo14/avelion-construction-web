import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1628",
          800: "#0D1E35",
          700: "#112540",
          600: "#152C4D",
        },
        gold: {
          DEFAULT: "#D4A855",
          400: "#DDB96A",
          600: "#B88C3A",
        },
        stone: {
          50: "#F7F6F3",
        },
        dark: "#6B7A8D",
        mid: "#D0D8E4",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "40px",
        "2xl": "64px",
        "3xl": "96px",
      },
    },
  },
  plugins: [],
};

export default config;
