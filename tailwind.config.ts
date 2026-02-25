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
        background: "var(--background)",
        foreground: "var(--foreground)",
        terracotta: "#c8502a",
        ink: "#111111",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)"],
        sans: ["var(--font-dm-mono)"],
        mono: ["var(--font-dm-mono)"],
      },
    },
  },
  plugins: [],
};

export default config;
