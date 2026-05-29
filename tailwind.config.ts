import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#07080d",
        graphite: "#11131c",
        ember: "#ffb86b",
        ion: "#5eead4",
        plasma: "#c084fc",
        signal: "#7dd3fc",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(94, 234, 212, 0.14), 0 24px 80px rgba(7, 8, 13, 0.55)",
        "glow-strong": "0 0 0 1px rgba(125, 211, 252, 0.28), 0 28px 90px rgba(94, 234, 212, 0.12)",
      },
      backgroundImage: {
        "mesh-radial":
          "radial-gradient(circle at 18% 20%, rgba(94, 234, 212, 0.13), transparent 28%), radial-gradient(circle at 84% 18%, rgba(192, 132, 252, 0.13), transparent 24%), radial-gradient(circle at 62% 90%, rgba(255, 184, 107, 0.1), transparent 26%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
      },
      gridTemplateColumns: {
        14: "repeat(14, minmax(0, 1fr))",
      },
    },
  },
  plugins: [],
};

export default config;
