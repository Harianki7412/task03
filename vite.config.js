import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  darkMode: "class", // Enable dark mode using a class
  theme: {
    extend: {
      colors: {
        primary: "#8A84FF", // A primary color for accents
        backgroundLight: "#FFFFFF",
        textLight: "#1A202C",
        backgroundDark: "#1A202C",
        textDark: "#E2E8F0",
      },
    },
  },
  animation: {
    marquee: "marquee var(--duration, 20s) linear infinite",
  },
  keyframes: {
    marquee: {
      "0%": { transform: "translateX(0%)" },
      "100%": { transform: "translateX(-100%)" },
    },
  },
});
