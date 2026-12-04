import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0a0a0a", volt: "#d4ff00", smoke: "#f5f5f4" },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;