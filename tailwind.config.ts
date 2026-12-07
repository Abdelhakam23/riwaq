import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D0C",
        surface: "#101312",
        raised: "#151917",
        bone: "#E9E1D2",
        paper: "#EDE5D4",
        muted: "#9A9C90",
        faint: "#7C7F75",
        rubric: "#C86A45",
        line: "rgba(233,225,210,0.10)",
      },
      fontFamily: {
        sans: ["IBM Plex Sans Arabic", "system-ui", "sans-serif"],
        display: ["Amiri", "serif"],
        quran: ["Amiri Quran", "Amiri", "serif"],
      },
      maxWidth: {
        page: "1180px",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%,100%": { opacity: "0.28" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.22,0.61,0.36,1) both",
        glow: "glow 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
