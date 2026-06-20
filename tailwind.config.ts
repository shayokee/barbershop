import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070707",
        charcoal: "#111111",
        panel: "#181818",
        smoke: "#232323",
        steel: "#A7ADB7",
        gold: "#C89B3C",
        "gold-light": "#DDB65D",
        cream: "#F7F1E6",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 18px 60px rgba(200, 155, 60, 0.18)",
        card: "0 28px 90px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgba(200,155,60,0.55), transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
