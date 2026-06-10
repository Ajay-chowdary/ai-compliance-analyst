import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2C302E",
        paper: "#F9F8F6",
        line: "#E5E4E0",
        moss: "#5C6B5D",
        olive: "#8A9A86",
        amber: "#D4A373",
        clay: "#C68767",
        terracotta: "#A75D4D",
        sage: "#9BB59A",
        peach: "#F4C9A8",
        sunshine: "#F0D78C",
        coral: "#E8927C",
        sand: "#EDE6DA"
      },
      borderRadius: {
        DEFAULT: "8px",
        md: "8px",
        lg: "10px",
        xl: "10px"
      },
      boxShadow: {
        card: "0 1px 3px rgba(44, 48, 46, 0.06), 0 1px 2px rgba(44, 48, 46, 0.04)",
        soft: "0 4px 12px rgba(44, 48, 46, 0.05)",
        colorful: "0 4px 16px rgba(232, 146, 124, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
