import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c0b09",
        bronze: "#b38857",
        ember: "#ff8f5a",
        fog: "#f3ece4"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(255, 143, 90, 0.18)"
      }
    }
  },
  plugins: []
} satisfies Config;
