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
        graphite: {
          DEFAULT: "#111418",
          900: "#08090C",
        },
        carbon: "#1B2027",
        sand: "#E7DFD2",
        ivory: "#F5F1EA",
        copper: {
          DEFAULT: "#B87333",
          400: "#C8884A",
          600: "#9D5F22",
        },
        steel: {
          DEFAULT: "#6F7A86",
          700: "#4D5662",
          light: "#C9CDD2",
        },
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
